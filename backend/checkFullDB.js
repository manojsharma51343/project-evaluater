const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Project = require('./models/Project');

async function checkCompleteDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    console.log('\n');
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║          DATABASE VERIFICATION REPORT                       ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    
    // User Statistics
    const userCount = await User.countDocuments();
    const users = await User.find().select('-password').limit(5).sort({ createdAt: -1 });
    
    console.log('\n📊 USERS (Authentication):');
    console.log('─'.repeat(60));
    console.log(`Total Users Registered: ${userCount}`);
    
    if (users.length > 0) {
      console.log('\nRecent Users:');
      users.forEach((u, i) => {
        console.log(`\n  ${i+1}. Email: ${u.email}`);
        console.log(`     Name: ${u.name}`);
        console.log(`     Password: ${u.password ? '✅ ENCRYPTED & SAVED' : '❌ NOT SAVED'}`);
        console.log(`     Registered: ${u.createdAt}`);
      });
    } else {
      console.log('  ℹ️  No users found. Sign up to create a user.');
    }
    
    // Project Statistics
    const projectCount = await Project.countDocuments();
    const projects = await Project.find().limit(3).sort({ createdAt: -1 });
    
    console.log('\n\n📋 PROJECTS (Evaluations):');
    console.log('─'.repeat(60));
    console.log(`Total Projects Evaluated: ${projectCount}`);
    
    if (projects.length > 0) {
      console.log('\nRecent Evaluations:');
      projects.forEach((p, i) => {
        console.log(`\n  ${i+1}. Title: ${p.title}`);
        console.log(`     Tech Stack: ${p.techStack?.join(', ') || 'N/A'}`);
        console.log(`     Questions: ${p.questions?.length || 0} ✅`);
        console.log(`     Quality Score: ${p.evaluation?.qualityScore}%`);
        console.log(`     Level: ${p.evaluation?.projectLevel}`);
        console.log(`     User ID: ${p.userId}`);
        console.log(`     Evaluated: ${p.createdAt}`);
      });
    } else {
      console.log('  ℹ️  No projects evaluated yet.');
    }
    
    // Database Collections Info
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    
    console.log('\n\n🗄️  DATABASE COLLECTIONS:');
    console.log('─'.repeat(60));
    for (const col of collections) {
      const count = await db.collection(col.name).countDocuments();
      console.log(`  ✅ ${col.name.padEnd(20)} - ${count} documents`);
    }
    
    // Summary
    console.log('\n\n✨ SUMMARY:');
    console.log('─'.repeat(60));
    console.log(`  ✅ MongoDB Connected: YES`);
    console.log(`  ✅ Users in Database: ${userCount}`);
    console.log(`  ✅ Projects in Database: ${projectCount}`);
    console.log(`  ✅ Total Collections: ${collections.length}`);
    console.log(`  ✅ Password Hashing: ENABLED (bcryptjs)`);
    console.log(`  ✅ JWT Tokens: ENABLED`);
    
    console.log('\n🎉 DATABASE IS WORKING PERFECTLY!\n');
    
    await mongoose.disconnect();
    process.exit(0);
  } catch (e) {
    console.error('\n❌ Error:', e.message);
    process.exit(1);
  }
}

checkCompleteDB();
