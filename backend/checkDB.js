const mongoose = require('mongoose');
require('dotenv').config();
const Project = require('./models/Project');

async function checkDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const count = await Project.countDocuments();
    const projects = await Project.find().limit(3).sort({ createdAt: -1 });
    
    console.log('\n========== DATABASE STATUS ==========');
    console.log('Total Projects Saved:', count);
    console.log('\nRecent Projects:');
    
    projects.forEach((p, i) => {
      console.log(`\n${i+1}. Title: ${p.title}`);
      console.log(`   Project ID: ${p._id}`);
      console.log(`   Questions Generated: ${p.questions?.length || 0}`);
      console.log(`   Level: ${p.evaluation?.projectLevel}`);
      console.log(`   Quality Score: ${p.evaluation?.qualityScore}%`);
      console.log(`   Tech Stack: ${p.techStack?.join(', ')}`);
      console.log(`   Saved At: ${p.createdAt}`);
    });
    
    console.log('\n=====================================\n');
    process.exit(0);
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
}

checkDB();
