const Project = require("../models/Project");
const { evaluateProject, generateQuestions, checkInternetPresence } = require("../utils/evaluationService");
const fs = require('fs');

// @desc    Upload and evaluate project
// @route   POST /api/projects/evaluate
exports.evaluateProjectUpload = async (req, res) => {
  try {
    let { title, techStack, problemStatement, additionalNotes, userId } = req.body;
    const file = req.file;

    console.log('Received data:', { title, techStack, problemStatement, additionalNotes, userId });
    console.log('TechStack type:', typeof techStack);
    console.log('TechStack value:', techStack);

    // Parse techStack if it's a JSON string
    if (typeof techStack === 'string') {
      try {
        techStack = JSON.parse(techStack);
        console.log('Parsed techStack:', techStack);
      } catch (e) {
        console.error('Parse error:', e);
        return res.status(400).json({ 
          error: "Invalid techStack format" 
        });
      }
    }

    // Validation
    if (!title || !problemStatement || !userId) {
      return res.status(400).json({ 
        error: "Please provide title, problemStatement, and userId" 
      });
    }

    if (!techStack || !Array.isArray(techStack) || techStack.length === 0) {
      console.error('TechStack validation failed:', techStack);
      return res.status(400).json({ 
        error: "TechStack must be a non-empty array" 
      });
    }

    if (problemStatement.length < 20) {
      return res.status(400).json({ 
        error: "Problem statement must be at least 20 characters" 
      });
    }

    // Run evaluation
    const evaluation = evaluateProject(techStack, problemStatement, additionalNotes);
    const questions = generateQuestions(evaluation.projectLevel, techStack);
    const internetPresence = checkInternetPresence(title, problemStatement);

    // Create project
    const project = new Project({
      title,
      description: problemStatement,
      userId,
      techStack,
      problemStatement,
      additionalNotes: additionalNotes || "",
      zipFilePath: file ? file.path : null,
      evaluation,
      internetPresence,
      questions
    });

    await project.save();

    res.status(201).json({
      success: true,
      projectId: project._id,
      evaluation: project.evaluation,
      internetPresence: project.internetPresence,
      questions: project.questions,
      message: "Project evaluated successfully"
    });

  } catch (err) {
    console.error('Evaluation error:', err);
    res.status(500).json({ error: err.message });
  }
};

// @desc    Get project evaluation results
// @route   GET /api/projects/:id/evaluation
exports.getProjectEvaluation = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json({
      projectId: project._id,
      title: project.title,
      evaluation: project.evaluation,
      internetPresence: project.internetPresence,
      questions: project.questions,
      techStack: project.techStack,
      createdAt: project.createdAt
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Create Project (original method)
// @route   POST /api/projects
exports.createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// @desc    Get All Projects
// @route   GET /api/projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Get Project by ID
// @route   GET /api/projects/:id
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Update Project
// @route   PUT /api/projects/:id
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Delete Project
// @route   DELETE /api/projects/:id
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    
    // Delete uploaded file if exists
    if (project && project.zipFilePath) {
      try {
        fs.unlinkSync(project.zipFilePath);
      } catch (fileErr) {
        console.error('Error deleting file:', fileErr);
      }
    }
    
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.status(200).json({ message: "Project deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
