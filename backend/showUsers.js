const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

async function showUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    const users = await User.find().select('-password');
    console.log('\n✅ Users in Database:\n');
    users.forEach((u, i) => {
      console.log(`${i+1}. Email: "${u.email}"`);
      console.log(`   Name: ${u.name}`);
      console.log(`   Created: ${u.createdAt}\n`);
    });
    
    process.exit(0);
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
}

showUsers();
