// Evaluation Logic for Projects

const evaluationQuestions = {
  'Beginner': [
    'What is the main functionality of this project?',
    'How would you describe the user interface design?',
    'What programming concepts are used in this project?',
    'How is the project structured?',
    'What are the external dependencies used?',
    'How is error handling implemented?',
    'What is the purpose of each main component?',
    'How do you handle user input validation?',
    'What authentication mechanisms are used (if any)?',
    'How is data stored and managed?',
    'What testing approach was taken?',
    'How would you improve this project?',
    'What is the performance consideration?',
    'How is code organization structured?',
    'What security measures are implemented?'
  ],
  'Intermediate': [
    'How is the application architecture designed?',
    'What design patterns are implemented?',
    'How is state management handled?',
    'What is the API design approach?',
    'How are database queries optimized?',
    'What middleware or plugins are used?',
    'How is the application tested?',
    'What scalability considerations exist?',
    'How is performance monitoring handled?',
    'What caching strategies are implemented?',
    'How are asynchronous operations managed?',
    'What logging and monitoring are in place?',
    'How is the deployment process structured?',
    'What CI/CD pipelines are used?',
    'How is code documentation maintained?'
  ],
  'Advanced': [
    'What microservices architecture patterns are implemented?',
    'How is distributed system consistency maintained?',
    'What are the horizontal scaling considerations?',
    'How are real-time features implemented?',
    'What message queuing systems are used?',
    'How is load balancing configured?',
    'What containerization strategy is employed?',
    'How is disaster recovery handled?',
    'What are the security protocols for data encryption?',
    'How is API versioning managed?',
    'What monitoring and observability solutions exist?',
    'How are performance bottlenecks identified?',
    'What database replication strategy is used?',
    'How is backup and recovery automated?',
    'What machine learning integrations exist?'
  ],
  'Professional': [
    'What enterprise-grade architecture is implemented?',
    'How is multi-tenancy supported?',
    'What compliance standards are met (GDPR, HIPAA, etc.)?',
    'How is zero-downtime deployment achieved?',
    'What advanced security frameworks are integrated?',
    'How is cross-region redundancy handled?',
    'What AI/ML models are deployed?',
    'How is real-time analytics processed?',
    'What blockchain integrations exist?',
    'How is quantum-safe encryption implemented?',
    'What IoT device integrations are present?',
    'How is edge computing utilized?',
    'What 5G optimization techniques are used?',
    'How is privacy-first architecture designed?',
    'What carbon-neutral infrastructure measures exist?'
  ]
};

const techStackScores = {
  'React': 15,
  'Vue': 12,
  'Angular': 18,
  'Node.js': 15,
  'Django': 12,
  'Flask': 10,
  'MongoDB': 12,
  'PostgreSQL': 15,
  'MySQL': 10,
  'GraphQL': 10,
  'Docker': 8,
  'Kubernetes': 12,
  'AWS': 10,
  'GCP': 10,
  'Azure': 10,
  'TypeScript': 8,
  'Python': 12,
  'Java': 15,
  'C++': 15,
  'Go': 10,
  'Microservices': 15,
  'Redis': 8,
  'Elasticsearch': 10,
  'RabbitMQ': 8,
  'Kafka': 12
};

function evaluateProject(techStack, problemStatement, additionalNotes, codeAnalysis = {}) {
  let suggestions = [];
  let strengths = [];
  let weaknesses = [];

  // ===== 1. TECH STACK ANALYSIS (0-25 points) =====
  let techScore = 0;
  const advancedTechs = ['Kubernetes', 'Microservices', 'GraphQL', 'Blockchain', 'AI/ML'];
  const intermediateTechs = ['Docker', 'Spring Boot', 'FastAPI', 'Redis', 'Kafka', 'PostgreSQL'];
  
  if (!techStack || techStack.length === 0) {
    techScore = 0;
    weaknesses.push('No technology stack specified');
    suggestions.push('Clearly define the technologies used in your project');
  } else {
    let hasAdvancedTech = techStack.some(t => advancedTechs.includes(t));
    let hasIntermediateTech = techStack.some(t => intermediateTechs.includes(t));
    let hasFrontend = techStack.some(t => ['React', 'Vue', 'Angular', 'Next.js'].includes(t));
    let hasBackend = techStack.some(t => ['Node.js', 'Django', 'Flask', 'Spring Boot', 'Java'].includes(t));
    let hasDatabase = techStack.some(t => ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'].includes(t));
    
    if (hasAdvancedTech && techStack.length >= 5) {
      techScore = 25;
      strengths.push('Enterprise-grade tech stack');
    } else if (hasAdvancedTech || techStack.length >= 6) {
      techScore = 20;
      strengths.push('Advanced technology selection');
    } else if (hasIntermediateTech || techStack.length >= 4) {
      techScore = 15;
      strengths.push('Good tech stack choice');
    } else if (techStack.length >= 2) {
      techScore = 10;
    } else {
      techScore = 5;
      weaknesses.push('Limited technology variety');
      suggestions.push('Consider adding complementary technologies (frontend + backend + database)');
    }
    
    if (hasFrontend && hasBackend && hasDatabase) {
      strengths.push('Full-stack architecture');
      techScore += 3;
    } else if (!hasFrontend) {
      weaknesses.push('Missing frontend framework');
    } else if (!hasBackend) {
      weaknesses.push('Missing backend framework');
    } else if (!hasDatabase) {
      weaknesses.push('Database not specified');
    }
    
    techScore = Math.min(techScore, 25);
  }

  // ===== 2. PROBLEM STATEMENT ANALYSIS (0-20 points) =====
  let problemScore = 0;
  
  if (!problemStatement || problemStatement.trim().length < 20) {
    problemScore = 0;
    weaknesses.push('Problem statement is too vague or missing');
    suggestions.push('Provide a detailed problem description (minimum 20 characters)');
  } else if (problemStatement.length < 50) {
    problemScore = 5;
    weaknesses.push('Problem statement lacks detail');
    suggestions.push('Expand problem statement to clearly explain what problem is solved');
  } else if (problemStatement.length < 150) {
    problemScore = 15;
    strengths.push('Clear problem definition');
  } else {
    problemScore = 20;
    strengths.push('Comprehensive problem statement');
  }

  // ===== 3. COMPLEXITY ANALYSIS (0-15 points) =====
  let complexityScore = 0;
  
  if (!techStack || techStack.length === 0) {
    complexityScore = 0;
    weaknesses.push('Cannot determine complexity without tech stack');
  } else if (techStack.length >= 7) {
    complexityScore = 15;
    strengths.push('High-complexity architecture');
  } else if (techStack.length >= 5) {
    complexityScore = 12;
    strengths.push('Medium-high complexity');
  } else if (techStack.length >= 3) {
    complexityScore = 8;
  } else {
    complexityScore = 3;
    weaknesses.push('Simple project structure');
  }

  // ===== 4. CODE QUALITY INDICATORS (0-20 points) =====
  let codeQualityScore = 0;
  const notes = additionalNotes ? additionalNotes.toLowerCase() : '';
  
  let qualityChecks = {
    hasTests: notes.includes('test') || notes.includes('jest') || notes.includes('pytest') || notes.includes('mocha'),
    hasDocumentation: notes.includes('doc') || notes.includes('readme') || notes.includes('wiki') || notes.includes('api doc'),
    hasErrorHandling: notes.includes('error') || notes.includes('exception') || notes.includes('try-catch') || notes.includes('error handling'),
    hasLogging: notes.includes('log') || notes.includes('logger') || notes.includes('sentry') || notes.includes('winston'),
    hasValidation: notes.includes('validation') || notes.includes('validator') || notes.includes('joi') || notes.includes('zod'),
    hasCaching: notes.includes('cache') || notes.includes('redis') || notes.includes('memoization'),
    hasSSL: notes.includes('ssl') || notes.includes('https') || notes.includes('encryption') || notes.includes('tls')
  };
  
  Object.values(qualityChecks).forEach(check => {
    if (check) codeQualityScore += 2.8;
  });
  
  codeQualityScore = Math.min(Math.round(codeQualityScore), 20);
  
  if (codeQualityScore === 0) {
    codeQualityScore = 2;
    weaknesses.push('Code quality metrics not provided');
    suggestions.push('Add unit tests, documentation, and error handling');
  } else if (codeQualityScore >= 15) {
    strengths.push('Production-ready code quality');
  }
  
  if (qualityChecks.hasTests) strengths.push('Automated testing');
  if (qualityChecks.hasDocumentation) strengths.push('Well documented');
  if (qualityChecks.hasErrorHandling) strengths.push('Comprehensive error handling');
  if (qualityChecks.hasLogging) strengths.push('Advanced logging');

  // ===== 5. ARCHITECTURE ANALYSIS (0-20 points) =====
  let architectureScore = 0;
  
  const archChecks = {
    hasScalability: notes.includes('scalable') || notes.includes('scale') || notes.includes('cluster') || notes.includes('distributed'),
    hasPerformance: notes.includes('performance') || notes.includes('optimization') || notes.includes('cache') || notes.includes('cdn'),
    hasSecurity: notes.includes('security') || notes.includes('encrypt') || notes.includes('auth') || notes.includes('jwt') || notes.includes('oauth'),
    hasMonitoring: notes.includes('monitor') || notes.includes('metric') || notes.includes('observ') || notes.includes('prometheus'),
    hasDevOps: techStack && (techStack.includes('Docker') || techStack.includes('Kubernetes') || notes.includes('ci/cd') || notes.includes('jenkins')),
    hasHA: notes.includes('high availability') || notes.includes('redundancy') || notes.includes('failover')
  };
  
  Object.values(archChecks).forEach(check => {
    if (check) architectureScore += 3.3;
  });
  
  architectureScore = Math.min(Math.round(architectureScore), 20);
  
  if (architectureScore === 0) {
    architectureScore = 2;
    weaknesses.push('Architecture details not provided');
    suggestions.push('Design for scalability, security, and maintainability');
  }
  
  if (archChecks.hasScalability) strengths.push('Scalable design');
  if (archChecks.hasSecurity) strengths.push('Security-focused');
  if (archChecks.hasMonitoring) strengths.push('Monitoring & observability');

  // ===== CALCULATE FINAL SCORE =====
  const qualityScore = Math.min(
    techScore + complexityScore + problemScore + codeQualityScore + architectureScore,
    100
  );

  // ===== DETERMINE PROJECT LEVEL =====
  let projectLevel = 'Beginner';
  if (qualityScore >= 85) {
    projectLevel = 'Professional';
    suggestions.push('Consider open-sourcing this project or publishing a case study');
    suggestions.push('Explore advanced features like AI/ML integration');
  } else if (qualityScore >= 65) {
    projectLevel = 'Advanced';
    suggestions.push('Implement advanced DevOps practices');
    suggestions.push('Add comprehensive monitoring and observability');
  } else if (qualityScore >= 45) {
    projectLevel = 'Intermediate';
    suggestions.push('Add more comprehensive testing');
    suggestions.push('Implement production deployment pipeline');
  } else {
    projectLevel = 'Beginner';
    suggestions.push('Focus on learning fundamentals and best practices');
    suggestions.push('Start with a simpler project scope');
  }

  const improvementPercentage = 100 - qualityScore;

  return {
    projectLevel,
    qualityScore: Math.round(qualityScore),
    improvementPercentage: Math.round(improvementPercentage),
    suggestions: suggestions.slice(0, 5),
    strengths: strengths.length > 0 ? strengths.slice(0, 4) : ['Good starting point'],
    weaknesses: weaknesses.length > 0 ? weaknesses.slice(0, 4) : [],
    breakdown: {
      tech: techScore,
      complexity: complexityScore,
      problemDefinition: problemScore,
      codeQuality: codeQualityScore,
      architecture: architectureScore
    }
  };
}

function generateQuestions(projectLevel, techStack = []) {
  const levelQuestions = evaluationQuestions[projectLevel] || evaluationQuestions['Beginner'];
  const questions = [];
  
  // Shuffle and pick 15 random questions
  const shuffled = levelQuestions.sort(() => Math.random() - 0.5);
  
  for (let i = 0; i < Math.min(15, shuffled.length); i++) {
    questions.push({
      id: i + 1,
      question: shuffled[i],
      difficulty: projectLevel === 'Professional' ? 'Hard' : projectLevel === 'Advanced' ? 'Hard' : projectLevel === 'Intermediate' ? 'Medium' : 'Easy',
      category: getCategory(shuffled[i], techStack)
    });
  }

  return questions;
}

function getCategory(question, techStack) {
  if (question.toLowerCase().includes('architecture')) return 'Architecture';
  if (question.toLowerCase().includes('security') || question.toLowerCase().includes('encryption')) return 'Security';
  if (question.toLowerCase().includes('performance') || question.toLowerCase().includes('optimization')) return 'Performance';
  if (question.toLowerCase().includes('testing')) return 'Testing';
  if (question.toLowerCase().includes('deployment') || question.toLowerCase().includes('ci/cd')) return 'Deployment';
  if (question.toLowerCase().includes('database') || question.toLowerCase().includes('data')) return 'Database';
  if (question.toLowerCase().includes('api')) return 'API Design';
  return 'General';
}

function checkInternetPresence(projectTitle, problemStatement) {
  // Simulated internet presence check
  // In production, this would use actual APIs to check GitHub, npm, PyPI, etc.
  
  const commonProjectNames = ['todo', 'chat', 'ecommerce', 'blog', 'cms', 'weather', 'calculator', 'portfolio'];
  const isCommon = commonProjectNames.some(name => projectTitle.toLowerCase().includes(name));
  
  return {
    existsOnline: isCommon ? Math.random() > 0.5 : false,
    similarityPercentage: isCommon ? Math.floor(Math.random() * 50) + 20 : Math.floor(Math.random() * 20),
    sources: isCommon ? ['GitHub', 'npm registry', 'CodePen'] : []
  };
}

module.exports = {
  evaluateProject,
  generateQuestions,
  checkInternetPresence
};
