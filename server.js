require('dotenv').config();
const express = require("express");
const fs = require("fs");
const nodemailer = require("nodemailer");
const app = express();
const path = require("path");
const port = process.env.PORT || 3000;
const usersFile = path.join(__dirname, 'users.json');
const tasksFile = path.join(__dirname, 'tasks.json');
const teamsFile = path.join(__dirname, 'teams.json');

// Email configuration
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

app.use(express.json());
app.use(express.static(__dirname));
app.use('/html', express.static(path.join(__dirname, 'html')));
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use('/img', express.static(path.join(__dirname, 'img')));

// Redirect root to index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'index.html'));
});

// Serve HTML pages
app.get('/index.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'index.html'));
});

app.get('/register.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'register.html'));
});

app.get('/login.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'login.html'));
});

app.get('/about.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'about.html'));
});

app.get('/contact.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'contact.html'));
});

app.get('/admin.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'admin.html'));
});

app.get('/teams.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'teams.html'));
});

// Read users from users.json
function readUsers() {
  try {
    const data = fs.readFileSync(usersFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    fs.writeFileSync(usersFile, JSON.stringify([]), "utf-8");
    return [];
  }
}

// Read tasks from tasks.json
function readTasks() {
  try {
    const data = fs.readFileSync(tasksFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    fs.writeFileSync(tasksFile, JSON.stringify([]), "utf-8");
    return [];
  }
}

// Read teams from teams.json
function readTeams() {
  try {
    const data = fs.readFileSync(teamsFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    fs.writeFileSync(teamsFile, JSON.stringify([]), "utf-8");
    return [];
  }
}

// Generate new ID for users
function generateNewUserId(users) {
  if (!users || users.length === 0) return 1;
  const ids = users.map(user => user.id);
  return Math.max(...ids) + 1;
}

// Send email notification for task assignment
async function sendTaskAssignmentEmail(task, assignedUserEmail) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: assignedUserEmail,
    subject: `New Task Assigned: ${task.name}`,
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            line-height: 1.6;
            background-color: #f4f4f4;
            padding: 0;
            margin: 0;
          }
          .email-wrapper {
            max-width: 600px;
            margin: 20px auto;
            background-color: white;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }

          /* Navigation Bar */
          .navbar {
            background-color: #0d6efd;
            color: white;
            padding: 20px 30px;
          }
          .navbar-content {
            display: table;
            width: 100%;
          }
          .logo-icon {
            background-color: white;
            color: #0d6efd;
            padding: 8px 15px;
            border-radius: 5px;
            font-weight: bold;
            font-size: 18px;
            display: inline-block;
            margin-right: 10px;
          }
          .navbar-brand {
            font-size: 20px;
            font-weight: 500;
            display: inline-block;
            vertical-align: middle;
          }

          /* Main Content */
          .container {
            padding: 40px 30px;
            background-color: white;
          }
          .greeting {
            font-size: 26px;
            color: #333;
            margin-bottom: 15px;
            font-weight: 600;
          }
          .intro-text {
            margin-bottom: 30px;
            font-size: 16px;
            color: #555;
            line-height: 1.6;
          }

          /* Task Card */
          .task-card {
            background-color: white;
            border: 1px solid #dee2e6;
            border-radius: 0.375rem;
            overflow: hidden;
            margin: 20px 0;
          }
          .task-card-header {
            background-color: #f8f9fa;
            padding: 15px 20px;
            border-bottom: 1px solid #dee2e6;
            font-size: 16px;
            font-weight: 600;
            color: #333;
          }
          .task-card-body {
            padding: 0;
          }
          .detail-row {
            padding: 15px 20px;
            border-bottom: 1px solid #f0f0f0;
          }
          .detail-row:last-child {
            border-bottom: none;
          }
          .label {
            font-weight: 600;
            color: #666;
            display: block;
            margin-bottom: 5px;
            font-size: 14px;
          }
          .value {
            color: #333;
            font-size: 15px;
          }

          /* Status Badges */
          .badge {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 4px;
            font-size: 13px;
            font-weight: 500;
          }
          .bg-success {
            background-color: #198754;
            color: white;
          }
          .bg-warning {
            background-color: #ffc107;
            color: #212529;
          }
          .bg-danger {
            background-color: #dc3545;
            color: white;
          }

          /* Priority Badges */
          .bg-info {
            background-color: #0dcaf0;
            color: #212529;
          }
          .bg-secondary {
            background-color: #6c757d;
            color: white;
          }

          /* Button */
          .btn-primary {
            display: inline-block;
            background-color: #0d6efd;
            color: white !important;
            padding: 12px 30px;
            text-decoration: none;
            border-radius: 0.375rem;
            font-weight: 500;
            margin-top: 10px;
          }
          .btn-center {
            text-align: center;
            margin-top: 25px;
          }

          /* Footer */
          .footer {
            background-color: #212529;
            color: white;
            padding: 30px;
            text-align: center;
          }
          .footer h5 {
            margin-bottom: 10px;
            font-size: 18px;
          }
          .footer p {
            margin: 10px 0;
            font-size: 14px;
            color: #adb5bd;
          }
          .footer hr {
            border: 0;
            border-top: 1px solid #495057;
            margin: 20px 0;
          }
          .footer .copyright {
            font-size: 13px;
            color: #6c757d;
          }
        </style>
      </head>
      <body>
        <div class="email-wrapper">
          <!-- Navigation Bar -->
          <div class="navbar">
            <div class="navbar-content">
              <span class="logo-icon">TMS</span>
              <span class="navbar-brand">Task Management System</span>
            </div>
          </div>

          <!-- Main Content -->
          <div class="container">
            <h2 class="greeting">Hello!</h2>
            <p class="intro-text">
              You have been assigned a new task by <strong>${task.createdBy}</strong>
            </p>

            <!-- Task Details Card -->
            <div class="task-card">
              <div class="task-card-header">Task Details</div>
              <div class="task-card-body">
                <div class="detail-row">
                  <span class="label">Task Name</span>
                  <span class="value"><strong>${task.name}</strong></span>
                </div>

                <div class="detail-row">
                  <span class="label">Status</span>
                  <span class="value">
                    <span class="badge ${task.status === 'Completed' ? 'bg-success' : task.status === 'In Progress' ? 'bg-warning' : 'bg-danger'}">${task.status}</span>
                  </span>
                </div>

                <div class="detail-row">
                  <span class="label">Priority</span>
                  <span class="value">
                    <span class="badge ${task.priority === 'High' ? 'bg-danger' : task.priority === 'Medium' ? 'bg-info' : 'bg-secondary'}">${task.priority}</span>
                  </span>
                </div>

                <div class="detail-row">
                  <span class="label">Due Date</span>
                  <span class="value">${task.dueDate}</span>
                </div>

                <div class="detail-row">
                  <span class="label">Assigned By</span>
                  <span class="value">${task.createdBy}</span>
                </div>
              </div>
            </div>

            <p style="margin: 25px 0; color: #555; font-size: 15px;">
              Please log in to the Task Management System to view more details and update the task status.
            </p>

            <div class="btn-center">
              <a href="http://localhost:3000" class="btn-primary">Login to System</a>
            </div>
          </div>

          <!-- Footer -->
          <div class="footer">
            <h5>Task Management System</h5>
            <p>Streamline your workflow and boost productivity with our comprehensive task management solution.</p>
            <hr>
            <p class="copyright">&copy; 2025 Task Management System. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${assignedUserEmail} for task: ${task.name}`);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

// ==================== USER AUTHENTICATION ENDPOINTS ====================

// User Registration
app.post("/register", (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "Username, email, and password are required." });
  }

  const users = readUsers();

  // Check if username already exists
  const existingUser = users.find(user => user.username === username);
  if (existingUser) {
    return res.status(409).json({ message: "Username already exists." });
  }

  // Check if email already exists
  const existingEmail = users.find(user => user.email === email);
  if (existingEmail) {
    return res.status(409).json({ message: "Email already exists." });
  }

  const newUser = {
    id: generateNewUserId(users),
    username: username.trim(),
    email: email.trim(),
    password: password,
    role: 'user',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf-8");

  // Return user without password
  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({
    message: "User registered successfully.",
    user: userWithoutPassword
  });
});

// User Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required." });
  }

  const users = readUsers();
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Invalid username or password." });
  }

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  res.json({
    message: "Login successful.",
    user: userWithoutPassword
  });
});

// Get all users
app.get("/users", (req, res) => {
  const users = readUsers();
  // Remove passwords from response
  const usersWithoutPasswords = users.map(({ password, ...user }) => user);
  res.json(usersWithoutPasswords);
});

// Get user by ID
app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const users = readUsers();
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

// Update user
app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { username, email, password, role } = req.body;
  const users = readUsers();

  const userIndex = users.findIndex(u => u.id === id);
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found." });
  }

  // Check if new username already exists (for different user)
  if (username && username !== users[userIndex].username) {
    const existingUser = users.find(u => u.username === username && u.id !== id);
    if (existingUser) {
      return res.status(409).json({ message: "Username already exists." });
    }
  }

  // Check if new email already exists (for different user)
  if (email && email !== users[userIndex].email) {
    const existingEmail = users.find(u => u.email === email && u.id !== id);
    if (existingEmail) {
      return res.status(409).json({ message: "Email already exists." });
    }
  }

  // Update user fields
  users[userIndex] = {
    ...users[userIndex],
    username: username ? username.trim() : users[userIndex].username,
    email: email ? email.trim() : users[userIndex].email,
    password: password ? password : users[userIndex].password,
    role: role ? role : users[userIndex].role,
    updatedAt: new Date().toISOString()
  };

  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf-8");

  // Return user without password
  const { password: _, ...userWithoutPassword } = users[userIndex];
  res.json({
    message: "User updated successfully.",
    user: userWithoutPassword
  });
});

// Delete user
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const users = readUsers();
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found." });
  }

  let deletedUser = users.splice(userIndex, 1)[0];
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf-8");

  // Return deleted user without password
  const { password: _, ...userWithoutPassword } = deletedUser;
  res.json({
    message: "User deleted successfully.",
    user: userWithoutPassword
  });
});

// ==================== TASK ENDPOINTS ====================

// Get all tasks
app.get("/tasks", (req, res) => {
  const tasks = readTasks();
  res.json(tasks);
});

// Add new task
app.post("/tasks", async (req, res) => {
  const { name, assignedTo, status, priority, dueDate, createdBy } = req.body;

  if (!name || !assignedTo || !status || !priority || !dueDate) {
    return res.status(400).json({ message: "All fields are required." });
  }

  const tasks = readTasks();
  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    name: name.trim(),
    assignedTo: assignedTo.trim(),
    createdBy: createdBy || assignedTo,
    status: status,
    priority: priority,
    dueDate: dueDate,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2), "utf-8");

  // Send email notification
  const users = readUsers();

  // Check if assigned to a team
  if (assignedTo.startsWith('team:')) {
    const teamId = parseInt(assignedTo.split(':')[1]);
    const teams = readTeams();
    const team = teams.find(t => t.id === teamId);

    if (team && team.members) {
      // Send email to all team members
      for (const memberUsername of team.members) {
        const user = users.find(u => u.username === memberUsername);
        if (user && user.email) {
          await sendTaskAssignmentEmail(newTask, user.email);
        }
      }
    }
  } else {
    // Assigned to individual user
    const assignedUser = users.find(u => u.username === assignedTo.trim());
    if (assignedUser && assignedUser.email) {
      await sendTaskAssignmentEmail(newTask, assignedUser.email);
    }
  }

  res.status(201).json({
    message: "Task created successfully.",
    task: newTask
  });
});

// Update task
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, assignedTo, status, priority, dueDate } = req.body;
  const tasks = readTasks();

  const taskIndex = tasks.findIndex(t => t.id === id);
  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found." });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    name: name ? name.trim() : tasks[taskIndex].name,
    assignedTo: assignedTo ? assignedTo.trim() : tasks[taskIndex].assignedTo,
    status: status || tasks[taskIndex].status,
    priority: priority || tasks[taskIndex].priority,
    dueDate: dueDate || tasks[taskIndex].dueDate,
    updatedAt: new Date().toISOString()
  };

  fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2), "utf-8");

  res.json({
    message: "Task updated successfully.",
    task: tasks[taskIndex]
  });
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found." });
  }

  let deletedTask = tasks.splice(taskIndex, 1)[0];
  fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2), "utf-8");

  res.json({
    message: "Task deleted successfully.",
    task: deletedTask
  });
});

// ==================== CONTACT FORM ENDPOINT ====================

// Send contact form email
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required." });
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `Contact Form: Message from ${name}`,
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            line-height: 1.6;
            background-color: #f4f4f4;
            padding: 0;
            margin: 0;
          }
          .email-wrapper {
            max-width: 600px;
            margin: 20px auto;
            background-color: white;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }
          .navbar {
            background-color: #0d6efd;
            color: white;
            padding: 20px 30px;
          }
          .navbar-content {
            display: table;
            width: 100%;
          }
          .logo-icon {
            background-color: white;
            color: #0d6efd;
            padding: 8px 15px;
            border-radius: 5px;
            font-weight: bold;
            font-size: 18px;
            display: inline-block;
            margin-right: 10px;
          }
          .navbar-brand {
            font-size: 20px;
            font-weight: 500;
            display: inline-block;
            vertical-align: middle;
          }
          .container {
            padding: 40px 30px;
            background-color: white;
          }
          .heading {
            font-size: 24px;
            color: #333;
            margin-bottom: 20px;
            font-weight: 600;
          }
          .info-card {
            background-color: white;
            border: 1px solid #dee2e6;
            border-radius: 0.375rem;
            overflow: hidden;
            margin: 20px 0;
          }
          .info-card-header {
            background-color: #f8f9fa;
            padding: 15px 20px;
            border-bottom: 1px solid #dee2e6;
            font-size: 16px;
            font-weight: 600;
            color: #333;
          }
          .info-card-body {
            padding: 20px;
          }
          .info-row {
            padding: 10px 0;
          }
          .label {
            font-weight: 600;
            color: #666;
            display: block;
            margin-bottom: 5px;
            font-size: 14px;
          }
          .value {
            color: #333;
            font-size: 15px;
          }
          .message-content {
            background-color: #f8f9fa;
            padding: 20px;
            border-left: 4px solid #0d6efd;
            margin-top: 15px;
            white-space: pre-wrap;
            word-wrap: break-word;
          }
          .footer {
            background-color: #212529;
            color: white;
            padding: 30px;
            text-align: center;
          }
          .footer h5 {
            margin-bottom: 10px;
            font-size: 18px;
          }
          .footer p {
            margin: 10px 0;
            font-size: 14px;
            color: #adb5bd;
          }
          .footer hr {
            border: 0;
            border-top: 1px solid #495057;
            margin: 20px 0;
          }
          .footer .copyright {
            font-size: 13px;
            color: #6c757d;
          }
        </style>
      </head>
      <body>
        <div class="email-wrapper">
          <div class="navbar">
            <div class="navbar-content">
              <span class="logo-icon">TMS</span>
              <span class="navbar-brand">Task Management System</span>
            </div>
          </div>

          <div class="container">
            <h2 class="heading">New Contact Form Submission</h2>

            <div class="info-card">
              <div class="info-card-header">Contact Information</div>
              <div class="info-card-body">
                <div class="info-row">
                  <span class="label">Name</span>
                  <span class="value">${name}</span>
                </div>
                <div class="info-row">
                  <span class="label">Email</span>
                  <span class="value">${email}</span>
                </div>
                <div class="info-row">
                  <span class="label">Message</span>
                  <div class="message-content">${message}</div>
                </div>
              </div>
            </div>

            <p style="margin: 20px 0; color: #555; font-size: 14px;">
              You can reply directly to this email to respond to ${name}.
            </p>
          </div>

          <div class="footer">
            <h5>Task Management System</h5>
            <p>Streamline your workflow and boost productivity with our comprehensive task management solution.</p>
            <hr>
            <p class="copyright">&copy; 2025 Task Management System. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Contact form email sent from ${name} (${email})`);
    res.json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error('Error sending contact email:', error);
    res.status(500).json({ message: "Failed to send message. Please try again later." });
  }
});

// ==================== TEAM ENDPOINTS ====================

// Get all teams
app.get("/teams", (req, res) => {
  const teams = readTeams();
  res.json(teams);
});

// Add new team
app.post("/teams", (req, res) => {
  const { name, members } = req.body;

  if (!name || !members || !Array.isArray(members)) {
    return res.status(400).json({ message: "Team name and members array are required." });
  }

  const teams = readTeams();
  const newTeam = {
    id: teams.length > 0 ? Math.max(...teams.map(t => t.id)) + 1 : 1,
    name: name.trim(),
    members: members,
    createdAt: new Date().toISOString()
  };

  teams.push(newTeam);
  fs.writeFileSync(teamsFile, JSON.stringify(teams, null, 2), "utf-8");

  res.status(201).json({
    message: "Team created successfully.",
    team: newTeam
  });
});

// Update team
app.put("/teams/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, members } = req.body;
  const teams = readTeams();

  const teamIndex = teams.findIndex(t => t.id === id);
  if (teamIndex === -1) {
    return res.status(404).json({ message: "Team not found." });
  }

  teams[teamIndex] = {
    ...teams[teamIndex],
    name: name ? name.trim() : teams[teamIndex].name,
    members: members || teams[teamIndex].members,
    updatedAt: new Date().toISOString()
  };

  fs.writeFileSync(teamsFile, JSON.stringify(teams, null, 2), "utf-8");

  res.json({
    message: "Team updated successfully.",
    team: teams[teamIndex]
  });
});

// Delete team
app.delete("/teams/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const teams = readTeams();
  const teamIndex = teams.findIndex(t => t.id === id);

  if (teamIndex === -1) {
    return res.status(404).json({ message: "Team not found." });
  }

  let deletedTeam = teams.splice(teamIndex, 1)[0];
  fs.writeFileSync(teamsFile, JSON.stringify(teams, null, 2), "utf-8");

  res.json({
    message: "Team deleted successfully.",
    team: deletedTeam
  });
});

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
