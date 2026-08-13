require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Project = require('../models/Project');
const Task = require('../models/Task');
const Issue = require('../models/Issue');
const Notification = require('../models/Notification');
const ProjectActivity = require('../models/ProjectActivity');
const CodeVersion = require('../models/CodeVersion');

const seedData = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/devspace_db';
    console.log(`Connecting to MongoDB at ${mongoURI}...`);
    await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 5000 });

    console.log('Clearing existing collection records...');
    await User.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});
    await Issue.deleteMany({});
    await Notification.deleteMany({});
    await ProjectActivity.deleteMany({});
    await CodeVersion.deleteMany({});

    console.log('Seeding demo users...');
    const salt = await bcrypt.genSalt(10);
    const defaultPassword = await bcrypt.hash('password123', salt);

    const studentUser = await User.create({
      name: 'Arun Kumar',
      email: 'arun@cit.edu.in',
      password: defaultPassword,
      role: 'student',
      institution: 'Coimbatore Institute of Technology',
      department: 'M.Sc. Decision and Computing Sciences',
      bio: 'Full Stack MERN Developer and Data Science student.',
      skills: [
        { name: 'React.js', level: 92 },
        { name: 'Node.js', level: 88 },
        { name: 'MongoDB', level: 84 },
        { name: 'Express.js', level: 86 },
        { name: 'Python', level: 75 },
      ],
      productivityScore: 92,
    });

    const studentUser2 = await User.create({
      name: 'Sruthi Ramesh',
      email: 'sruthi@cit.edu.in',
      password: defaultPassword,
      role: 'student',
      institution: 'Coimbatore Institute of Technology',
      department: 'M.Sc. Decision and Computing Sciences',
      bio: 'Frontend enthusiast & UI/UX Specialist.',
      skills: [
        { name: 'React.js', level: 95 },
        { name: 'CSS3 / UI Design', level: 90 },
        { name: 'TypeScript', level: 80 },
      ],
      productivityScore: 89,
    });

    const adminUser = await User.create({
      name: 'Prof. Evaluation Admin',
      email: 'admin@cit.edu.in',
      password: defaultPassword,
      role: 'admin',
      institution: 'Coimbatore Institute of Technology',
      department: 'Dept of Computing Sciences',
      bio: 'Lab Evaluator and Academic Supervisor.',
      productivityScore: 98,
    });

    console.log('Seeding projects...');
    const project1 = await Project.create({
      title: 'DevSpace AI Workspace',
      description: 'Intelligent collaborative student project management & AI code quality analysis platform.',
      owner: studentUser._id,
      collaborators: [
        { user: studentUser2._id, role: 'developer' },
      ],
      status: 'Active',
      priority: 'Critical',
      tags: ['MERN', 'React', 'AI', 'NodeJS'],
      healthScore: 88,
      healthStatus: 'Healthy',
      progress: 65,
      deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      isPublic: true,
      repositoryUrl: 'https://github.com/cit-devspace/devspace-ai',
    });

    const project2 = await Project.create({
      title: 'Smart Health Monitoring System',
      description: 'IoT and React dashboard for monitoring hospital vitals and predictive patient alerts.',
      owner: studentUser2._id,
      collaborators: [
        { user: studentUser._id, role: 'developer' },
      ],
      status: 'Planning',
      priority: 'High',
      tags: ['IoT', 'React', 'Python', 'Machine Learning'],
      healthScore: 78,
      healthStatus: 'Healthy',
      progress: 30,
      deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
      isPublic: true,
      repositoryUrl: 'https://github.com/cit-devspace/smart-health',
    });

    console.log('Seeding tasks...');
    await Task.create([
      {
        title: 'Implement JWT Auth & Middleware',
        description: 'Secure backend routes with JSON Web Token verification & bcrypt hashing.',
        project: project1._id,
        assignedTo: studentUser._id,
        status: 'Completed',
        priority: 'Critical',
        deadline: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        labels: ['Backend', 'Security'],
      },
      {
        title: 'Design Dynamic Recharts Analytics Component',
        description: 'Build interactive line and bar charts for productivity & task metrics.',
        project: project1._id,
        assignedTo: studentUser2._id,
        status: 'In Progress',
        priority: 'High',
        deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        labels: ['Frontend', 'UI'],
      },
      {
        title: 'Monaco Editor Integration & Version Commit System',
        description: 'Integrate Monaco editor with language selection and version history rollback.',
        project: project1._id,
        assignedTo: studentUser._id,
        status: 'Review',
        priority: 'Medium',
        deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        labels: ['Feature'],
      },
    ]);

    console.log('Seeding issues...');
    await Issue.create([
      {
        title: 'CORS header warning on cross-origin requests',
        description: 'Ensure backend server enables CORS headers for Vite client during local testing.',
        project: project1._id,
        reporter: studentUser2._id,
        assignedTo: studentUser._id,
        severity: 'Medium',
        status: 'Resolved',
        comments: [
          { user: studentUser._id, content: 'Fixed by configuring express cors middleware in server.js' },
        ],
      },
      {
        title: 'Overdue task counter not updating on drag and drop',
        description: 'Kanban board state update needs to trigger project progress recalculation API.',
        project: project1._id,
        reporter: studentUser._id,
        assignedTo: studentUser2._id,
        severity: 'Low',
        status: 'Open',
      },
    ]);

    console.log('Seeding initial notifications...');
    await Notification.create([
      {
        user: studentUser._id,
        type: 'task_assigned',
        message: 'You were assigned task "Monaco Editor Integration & Version Commit System"',
      },
      {
        user: studentUser._id,
        type: 'project_update',
        message: 'Project "DevSpace AI Workspace" health score updated to 88/100 (Healthy)',
      },
    ]);

    console.log('Seeding project activities...');
    await ProjectActivity.create([
      {
        project: project1._id,
        user: studentUser._id,
        action: 'System Initialized',
        details: 'Project environment configured for 22MDC55 MERN Lab Evaluation.',
      },
    ]);

    console.log('================================================');
    console.log('SEEDING COMPLETED SUCCESSFULLY!');
    console.log('================================================');
    console.log('Demo Credentials for Viva / Testing:');
    console.log('Student Account: email: arun@cit.edu.in | password: password123');
    console.log('Student 2 Account: email: sruthi@cit.edu.in | password: password123');
    console.log('Admin Account: email: admin@cit.edu.in | password: password123');
    console.log('================================================');

    process.exit(0);
  } catch (error) {
    console.error('\n================================================');
    console.error('[MongoDB Connection Failed]:', error.message);
    console.error('================================================');
    console.error('To fix this, choose one of the following options:');
    console.error('Option 1: Start your local MongoDB service on Windows (e.g. net start MongoDB)');
    console.error('Option 2: Paste your MongoDB Atlas cloud URI into server/.env:');
    console.error('          MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/devspace_db');
    console.error('================================================\n');
    process.exit(1);
  }
};

seedData();
