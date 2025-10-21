# TMS - Task Management System

## Overview

TMS (Task Management System) is a comprehensive web-based application designed to streamline workflow and boost productivity through efficient task management. The system allows users to create, assign, track, and manage tasks with features like team collaboration, email notifications, and role-based access control.

---

## Table of Contents

1. [Features](#features)
2. [Technologies Used](#technologies-used)
3. [Installation & Setup](#installation--setup)
4. [Project Structure](#project-structure)
5. [User Roles](#user-roles)
6. [System Features](#system-features)
7. [API Endpoints](#api-endpoints)
8. [Pages Overview](#pages-overview)
9. [Email Functionality](#email-functionality)
10. [Usage Guide](#usage-guide)

---

## Features

### Core Features
- ✅ User authentication (Login/Register)
- ✅ Role-based access control (Admin/User)
- ✅ Task creation, editing, and deletion
- ✅ Task assignment to individuals or teams
- ✅ Real-time task status tracking
- ✅ Priority levels (High, Medium, Low)
- ✅ Due date management
- ✅ Task status (In Progress, Completed, Overdue)
- ✅ Automatic overdue detection
- ✅ Team management (Admin only)
- ✅ User management (Admin only)
- ✅ Email notifications for task assignments
- ✅ Contact form with email integration
- ✅ Dashboard with statistics and analytics
- ✅ Responsive design (Bootstrap 5)

---

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Nodemailer** - Email service integration
- **File System (fs)** - JSON-based data storage

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling
- **JavaScript (ES6+)** - Client-side functionality
- **Bootstrap 5** - UI framework
- **Fetch API** - HTTP requests

### Data Storage
- **JSON files** - Lightweight database
  - `users.json` - User data
  - `tasks.json` - Task data
  - `teams.json` - Team data

---

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- Gmail account (for email notifications)

### Step 1: Install Dependencies

```bash
npm install
```

**Dependencies:**
- express
- nodemailer

### Step 2: Configure Email Settings

Edit `server.js` (lines 12-18) with your Gmail credentials:

```javascript
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',      // Your Gmail address
    pass: 'your-app-password'           // Your Gmail app password
  }
});
```

**Note:** Use Gmail App Password, not your regular password. Generate one from Google Account Settings → Security → 2-Step Verification → App passwords.

### Step 3: Start the Server

```bash
node server.js
```

The server will start at: `http://localhost:3000`

### Step 4: Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

### Default Admin Account
- **Username:** admin
- **Password:** admin

---

## Project Structure

```
TMS/
│
├── html/                      # HTML pages
│   ├── index.html            # Dashboard (Home page)
│   ├── login.html            # Login page
│   ├── register.html         # Registration page
│   ├── admin.html            # Admin panel (User management)
│   ├── teams.html            # Teams management
│   ├── about.html            # About Us page
│   └── contact.html          # Contact Us page
│
├── js/                        # JavaScript files
│   ├── index.js              # Dashboard functionality
│   ├── admin.js              # Admin panel functionality
│   ├── teams.js              # Teams management functionality
│   └── login.js              # Login/Register functionality
│
├── css/                       # Stylesheets
│   └── index.css             # Main styles
│
├── users.json                 # User database
├── tasks.json                 # Tasks database
├── teams.json                 # Teams database
│
├── server.js                  # Express server & API endpoints
├── package.json               # Project dependencies
└── README.md                  # This file
```

---

## User Roles

### 1. Admin
**Privileges:**
- All user privileges
- Access to Admin Panel
- Create, edit, delete users
- Create, edit, delete teams
- View all system data
- Manage user roles

**Restrictions:**
- Only one admin account (username: "admin")

### 2. Regular User
**Privileges:**
- Create tasks
- Assign tasks to themselves or others
- View tasks they created or are assigned to
- Update task status
- Edit/delete their own tasks
- View dashboard statistics

**Restrictions:**
- Cannot access Admin Panel
- Cannot access Teams management
- Cannot modify other users' tasks

---

## System Features

### 1. Dashboard (Home Page)

**Statistics Cards:**
- **Total Tasks** - Shows all user's tasks
- **Completed Tasks** - Tasks with "Completed" status
- **In Progress** - Tasks currently being worked on
- **Overdue Tasks** - Past due date tasks
- **Completion Rate** - Percentage of completed tasks

**Task Table:**
- View all tasks (created by or assigned to current user)
- Filter by status (click on stat cards)
- Edit task details
- Delete tasks
- Change task status inline
- View team assignments with member dropdown

**Features:**
- Click on status cards to filter tasks
- Automatic overdue detection
- Team name displays with member list
- Edit/Delete buttons (disabled for completed tasks)

### 2. Task Management

**Create Task:**
- Task name
- Assign to user or team
- Status (In Progress, Completed, Overdue)
- Priority (High, Medium, Low)
- Due date
- Automatically tracks creator

**Edit Task:**
- Modify any field except creator
- Cannot edit completed tasks
- Updates timestamp

**Delete Task:**
- Permanent deletion
- Cannot delete completed tasks
- Confirmation required

**Email Notifications:**
- Automatic email when task assigned
- Sends to individual users
- Sends to all team members when assigned to team
- Professional HTML email template
- Includes all task details

### 3. Team Management (Admin Only)

**Create Team:**
- Team name
- Select multiple members
- Auto-generates team ID

**Edit Team:**
- Modify team name
- Add/remove members
- Track last update

**Delete Team:**
- Remove team
- Confirmation required
- Tasks assigned to team remain

**Statistics:**
- Total teams
- Total members across all teams

### 4. User Management (Admin Only)

**View Users:**
- All registered users
- User roles (Admin/User)
- Email addresses
- Registration dates

**Edit User:**
- Change username
- Update email
- Modify role
- Cannot edit passwords

**Delete User:**
- Remove user from system
- Cannot delete self
- Confirmation required

**Statistics:**
- Total users
- Total admins
- Total regular users

### 5. Contact Form

**Features:**
- Send messages directly to admin email
- Professional email template
- Reply-to field set to sender
- Success/error feedback

**Fields:**
- Name (required)
- Email (required)
- Message (required)

---

## API Endpoints

### User Authentication

#### Register User
```
POST /register
Body: {
  username: string,
  email: string,
  password: string
}
Response: User object (without password)
```

#### Login
```
POST /login
Body: {
  username: string,
  password: string
}
Response: User object with role
```

#### Get All Users
```
GET /users
Response: Array of users (without passwords)
```

#### Get User by ID
```
GET /users/:id
Response: User object
```

#### Update User
```
PUT /users/:id
Body: {
  username: string,
  email: string,
  role: string
}
Response: Updated user object
```

#### Delete User
```
DELETE /users/:id
Response: Deleted user object
```

---

### Task Management

#### Get All Tasks
```
GET /tasks
Response: Array of tasks
```

#### Create Task
```
POST /tasks
Body: {
  name: string,
  assignedTo: string,
  status: string,
  priority: string,
  dueDate: string,
  createdBy: string
}
Response: New task object
Note: Sends email notification
```

#### Update Task
```
PUT /tasks/:id
Body: {
  name: string,
  assignedTo: string,
  status: string,
  priority: string,
  dueDate: string
}
Response: Updated task object
```

#### Delete Task
```
DELETE /tasks/:id
Response: Deleted task object
```

---

### Team Management

#### Get All Teams
```
GET /teams
Response: Array of teams
```

#### Create Team
```
POST /teams
Body: {
  name: string,
  members: array of usernames
}
Response: New team object
```

#### Update Team
```
PUT /teams/:id
Body: {
  name: string,
  members: array of usernames
}
Response: Updated team object
```

#### Delete Team
```
DELETE /teams/:id
Response: Deleted team object
```

---

### Contact Form

#### Send Contact Message
```
POST /contact
Body: {
  name: string,
  email: string,
  message: string
}
Response: Success message
Note: Sends email to admin
```

---

## Pages Overview

### 1. Login Page (`login.html`)
- User authentication
- Stores user session in localStorage
- Redirects to dashboard on success
- Link to registration

### 2. Registration Page (`register.html`)
- New user registration
- Email validation
- Username uniqueness check
- Auto-assigns "user" role
- Link to login

### 3. Dashboard (`index.html`)
- Main application page
- Task statistics
- Task table with filters
- Create new tasks
- Edit/delete tasks
- Team assignment display

### 4. Admin Panel (`admin.html`)
- User management (Admin only)
- View all users
- Edit user details
- Delete users
- User statistics

### 5. Teams Management (`teams.html`)
- Team CRUD operations (Admin only)
- View team members
- Multi-select member assignment
- Team statistics

### 6. About Us (`about.html`)
- Company mission
- System information
- Consistent navbar

### 7. Contact Us (`contact.html`)
- Contact form
- Sends email to admin
- Professional email template

---

## Email Functionality

### Task Assignment Email

**Triggers:**
- New task created and assigned
- Assigned to individual user OR team

**Recipients:**
- Individual: Assigned user's email
- Team: All team members' emails

**Email Content:**
- Professional HTML template
- TMS branding (logo and colors)
- Task details (name, status, priority, due date, creator)
- Login button
- Footer with company info

**Template Design:**
- Matches website design
- Bootstrap-style badges
- Responsive layout
- Color-coded priorities

### Contact Form Email

**Triggers:**
- User submits contact form

**Recipient:**
- Admin email (rmsh9292@gmail.com)

**Email Content:**
- Sender's name and email
- Message content
- Reply-to field for easy response

---

## Usage Guide

### For Regular Users

#### 1. Register & Login
1. Go to `http://localhost:3000`
2. Click "Registration"
3. Fill in username, email, password
4. Click "Register"
5. Login with credentials

#### 2. Create a Task
1. Click "Add Task" button
2. Enter task name
3. Select assignee (user or team)
4. Choose status
5. Set priority
6. Pick due date
7. Click "Save Task"

#### 3. Manage Tasks
- **View:** See all your tasks in the table
- **Filter:** Click status cards to filter
- **Edit:** Click "Edit" button, modify, save
- **Delete:** Click "Delete" button, confirm
- **Status:** Use dropdown in Status column

#### 4. View Statistics
- Check dashboard cards for quick overview
- Monitor completion rate
- Track overdue tasks

### For Admin Users

#### 1. Manage Users
1. Login as admin
2. Click "Admin Panel" in navbar
3. View all users
4. Click "Edit" to modify user
5. Click "Delete" to remove user

#### 2. Manage Teams
1. Click "Teams" in navbar
2. Click "Add Team"
3. Enter team name
4. Select members (Ctrl+Click for multiple)
5. Click "Save Team"

#### 3. Assign Tasks to Teams
1. Create task
2. In "Assigned To" dropdown, select team
3. All team members receive email
4. Team name displays with member dropdown

---

## Important Notes

### Security Considerations

⚠️ **This is a development/learning project. For production use:**

1. **Password Hashing:** Passwords are stored in plain text. Use bcrypt or similar.
2. **Authentication:** Implement JWT tokens instead of localStorage.
3. **HTTPS:** Use SSL/TLS encryption.
4. **Input Validation:** Add server-side validation.
5. **SQL Injection:** Consider using a proper database (MongoDB, PostgreSQL).
6. **Email Security:** Store credentials in environment variables.
7. **CORS:** Configure proper CORS policies.
8. **Rate Limiting:** Add rate limiting to prevent abuse.

### Data Storage

- All data stored in JSON files
- No database required
- Data persists between server restarts
- Suitable for small-scale applications
- Consider migrating to database for production

### Browser Compatibility

- Chrome (recommended)
- Firefox
- Edge
- Safari
- Requires JavaScript enabled

---

## Troubleshooting

### Server won't start
**Solution:** Check if port 3000 is available
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <process_id> /F
```

### Emails not sending
**Solutions:**
1. Verify Gmail credentials
2. Enable "Less secure app access" in Gmail
3. Use App Password instead of regular password
4. Check internet connection

### Can't login
**Solutions:**
1. Use default admin credentials (admin/admin)
2. Check users.json for registered users
3. Clear browser localStorage
4. Restart server

### Tasks not appearing
**Solutions:**
1. Verify user is logged in
2. Check if tasks assigned to current user
3. Clear filters (click "Show All")
4. Refresh page

---

## Future Enhancements

### Planned Features
- [ ] Task comments and activity logs
- [ ] File attachments
- [ ] Task dependencies
- [ ] Calendar view
- [ ] Search and advanced filtering
- [ ] Export reports (PDF, Excel)
- [ ] Mobile app
- [ ] Real-time notifications
- [ ] Task templates
- [ ] Time tracking
- [ ] Kanban board view
- [ ] Dark mode

### Technical Improvements
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Password encryption
- [ ] JWT authentication
- [ ] WebSocket for real-time updates
- [ ] API documentation (Swagger)
- [ ] Unit tests
- [ ] Docker containerization
- [ ] CI/CD pipeline

---

## Support & Contact

For questions, issues, or contributions:

- **Email:** rmsh9292@gmail.com
- **Project Location:** C:\Users\ITS\Desktop\COD\TMS
- **Server:** http://localhost:3000

---

## License

This project is created for educational purposes.

---

## Acknowledgments

- Bootstrap for UI components
- Nodemailer for email integration
- Express.js for server framework

---

**Last Updated:** October 11, 2025

**Version:** 1.0.0
