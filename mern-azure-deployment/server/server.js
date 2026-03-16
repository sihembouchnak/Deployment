const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB error:', err));

// Sample User Schema
const userSchema = new mongoose.Schema({
  name: String,
  role: String,
  avatar: String
});
const User = mongoose.model('User', userSchema);

// Sample Project Schema
const projectSchema = new mongoose.Schema({
  title: String,
  status: String
});
const Project = mongoose.model('Project', projectSchema);

// Routes
app.get('/api/users', async (req, res) => {
  const users = await User.find();
  if (users.length === 0) {
    // Seed data
    await User.insertMany([
      {name: 'Sihem Bouchnak', role: 'Student', avatar: 'woman1'},
      {name: 'User man1', role: '', avatar: 'man1'},
      {name: 'User woman2', role: '', avatar: 'woman2'},
      {name: 'User man2', role: '', avatar: 'man2'}
    ]);
    res.json(await User.find());
  } else {
    res.json(users);
  }
});

app.get('/api/projects', async (req, res) => {
  const projects = await Project.find();
  if (projects.length === 0) {
    await Project.insertMany([
      {title: 'Cloud Fundamentals & Deployment', status: 'Unlocked'}
    ]);
    res.json(await Project.find());
  } else {
    res.json(projects);
  }
});

// Serve React build
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'public')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
