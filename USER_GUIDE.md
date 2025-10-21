# TMS User Guide

**Task Management System - Complete User Manual**

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [For Regular Users](#for-regular-users)
3. [For Admin Users](#for-admin-users)
4. [Common Tasks](#common-tasks)
5. [Tips & Tricks](#tips--tricks)
6. [Troubleshooting](#troubleshooting)
7. [FAQ](#faq)

---

## Getting Started

### First Time Access

1. **Open Browser**
   - Launch your web browser (Chrome, Firefox, Edge, Safari)

2. **Navigate to TMS**
   ```
   http://localhost:3000
   ```

3. **You'll see the Login Page**
   - If you don't have an account, click "Registration"
   - If you have an account, enter your credentials

### Registration (New Users)

**Step 1:** Click the "Registration" button on the login page

**Step 2:** Fill in the registration form:
- **Username:** Choose a unique username (alphanumeric)
- **Email:** Enter your valid email address
- **Password:** Create a secure password

**Step 3:** Click "Register"

**Step 4:** You'll be redirected to the login page

**Step 5:** Login with your new credentials

**Note:** All new accounts are created with "User" role by default

### Login (Existing Users)

**Step 1:** Enter your username

**Step 2:** Enter your password

**Step 3:** Click "Login"

**Step 4:** You'll be redirected to the Dashboard

---

## For Regular Users

### Dashboard Overview

When you login, you'll see the **Dashboard** (Home Page):

#### Top Section: Statistics Cards

1. **Total Tasks** (Blue Card)
   - Shows total number of your tasks
   - Click to view all tasks

2. **Completed Tasks** (Green Card)
   - Shows completed tasks count
   - Click to filter only completed tasks
   - Displays completion percentage

3. **In Progress** (Yellow Card)
   - Shows tasks currently being worked on
   - Click to filter only in-progress tasks

4. **Overdue Tasks** (Red Card)
   - Shows tasks past their due date
   - Click to filter only overdue tasks

#### Main Section: Tasks Table

**Columns:**
- **Task Name:** Name of the task
- **Assigned To:** Person or team assigned (you can see team members)
- **Created By:** Who created the task
- **Status:** Current status (dropdown to change)
- **Priority:** High, Medium, or Low
- **Due Date:** Deadline
- **Actions:** Edit and Delete buttons

### Creating a Task

**Step 1:** Click the "Add Task" button (top right)

**Step 2:** Fill in the task form:

- **Task Name**
  - Enter a clear, descriptive name
  - Example: "Complete project documentation"

- **Assigned To**
  - Select a user from the dropdown
  - OR select a team (if available)
  - Default: Your username

- **Status**
  - Choose: In Progress, Completed, or Overdue
  - Default: In Progress

- **Priority**
  - Choose: High, Medium, or Low
  - Use High for urgent tasks

- **Due Date**
  - Click the calendar icon
  - Select the deadline date

**Step 3:** Click "Save Task"

**Result:**
- Task appears in the table
- Email notification sent to assigned user/team
- Task added to your statistics

### Editing a Task

**Step 1:** Find the task in the table

**Step 2:** Click the "Edit" button (blue button)

**Step 3:** Modify any fields you want to change

**Step 4:** Click "Update Task"

**Note:** You cannot edit completed tasks

### Deleting a Task

**Step 1:** Find the task in the table

**Step 2:** Click the "Delete" button (red button)

**Step 3:** Confirm deletion in the popup

**Warning:** This action cannot be undone!

**Note:** You cannot delete completed tasks

### Changing Task Status

**Quick Method:**

1. Find the task in the table
2. Click the status dropdown in the "Status" column
3. Select new status
4. Status updates automatically

**Available Statuses:**
- **In Progress:** Currently being worked on
- **Completed:** Finished (Edit/Delete disabled)
- **Overdue:** Past due date (automatically set by system)

### Viewing Team Assignments

When a task is assigned to a team:

1. **Team Name** appears in "Assigned To" column
2. **Blue dropdown button** shows the team name
3. **Click the button** to see all team members
4. **Dropdown list** displays everyone on the team

### Filtering Tasks

**Method 1: Click Statistics Cards**
- Click "Completed" card → Shows only completed tasks
- Click "In Progress" card → Shows only in-progress tasks
- Click "Overdue" card → Shows only overdue tasks
- Click "Total Tasks" → Shows all tasks

**Method 2: Show All Button**
- When filtered, click "Show All" button in table header
- Returns to unfiltered view

### Navigation

Use the navigation bar at the top:

- **Home:** Dashboard (current page)
- **About Us:** Information about TMS
- **Contact Us:** Send a message to admin
- **Sign Out:** Logout from the system

---

## For Admin Users

Admins have all regular user features PLUS:

### Additional Menu Items

- **Admin Panel:** User management
- **Teams:** Team management

### User Management

**Access:** Click "Admin Panel" in the navigation bar

#### View All Users

**Statistics Cards:**
- Total Users
- Total Admins
- Total Regular Users

**Users Table:**
- ID, Username, Email, Role, Registration Date
- Edit and Delete buttons for each user

#### Edit a User

**Step 1:** Click "Edit" button next to the user

**Step 2:** Modify user information:
- Username
- Email
- Role (Admin or User)

**Step 3:** Click "Save Changes"

**Note:** You cannot change passwords through edit

#### Delete a User

**Step 1:** Click "Delete" button next to the user

**Step 2:** Confirm deletion

**Restrictions:**
- Cannot delete yourself
- Deletion is permanent

### Team Management

**Access:** Click "Teams" in the navigation bar

#### View All Teams

**Statistics Cards:**
- Total Teams
- Total Members (across all teams)

**Teams Table:**
- ID, Team Name, Members, Creation Date
- Edit and Delete buttons

#### Create a Team

**Step 1:** Click "Add Team" button

**Step 2:** Fill in team information:

- **Team Name**
  - Enter a descriptive name
  - Example: "Development Team"

- **Team Members**
  - **Multi-select dropdown**
  - Hold Ctrl (Windows) or Cmd (Mac)
  - Click multiple users
  - Must select at least one member

**Step 3:** Click "Save Team"

#### Edit a Team

**Step 1:** Click "Edit" button next to the team

**Step 2:** Modify:
- Team name
- Add/remove members

**Step 3:** Click "Update Team"

#### Delete a Team

**Step 1:** Click "Delete" button next to the team

**Step 2:** Confirm deletion

**Note:** Tasks assigned to deleted teams will still show team name

#### Assigning Tasks to Teams

**When creating/editing a task:**

1. In "Assigned To" dropdown
2. You'll see two sections:
   - **Teams** (top section)
   - **Users** (bottom section)
3. Select a team
4. Click "Save Task"

**Result:**
- All team members receive email notification
- Team name appears with member dropdown
- All team members can view/edit the task

---

## Common Tasks

### How to Check Your Tasks

1. Login to Dashboard
2. You'll see all tasks where:
   - You are the creator, OR
   - You are assigned to the task

### How to See Only Your Overdue Tasks

1. Click the red "Overdue" card
2. Table filters to show only overdue tasks
3. Click "Show All" to reset

### How to Complete a Task

**Method 1:**
1. Find task in table
2. Click status dropdown
3. Select "Completed"

**Method 2:**
1. Click "Edit" button
2. Change status to "Completed"
3. Click "Update Task"

**Note:** Once completed, task cannot be edited or deleted

### How to Change Task Priority

1. Click "Edit" button on the task
2. Change Priority dropdown
3. Click "Update Task"

### How to Contact Admin

1. Click "Contact Us" in navigation
2. Fill in the contact form:
   - Your name
   - Your email
   - Your message
3. Click "Send Message"
4. Admin receives email with your message

---

## Tips & Tricks

### Productivity Tips

1. **Set Realistic Due Dates**
   - Give yourself enough time
   - Account for dependencies

2. **Use Priority Wisely**
   - High: Urgent and important
   - Medium: Important but not urgent
   - Low: Nice to have

3. **Check Dashboard Daily**
   - Review overdue tasks first
   - Plan your day accordingly

4. **Use Teams for Collaboration**
   - Create teams for projects
   - Assign tasks to entire team
   - Everyone stays informed

### Efficiency Tips

1. **Keyboard Shortcuts**
   - Tab: Navigate form fields
   - Enter: Submit forms
   - Esc: Close modals

2. **Filter by Status**
   - Quickly find tasks by clicking stat cards
   - Focus on what matters

3. **Bulk Operations**
   - Select same team for related tasks
   - Assign multiple tasks at once

### Best Practices

1. **Clear Task Names**
   - Be specific
   - Include action verb
   - Example: "Review Q4 report" not "Report"

2. **Regular Updates**
   - Update status as you progress
   - Keep team informed

3. **Communication**
   - Use Contact form for issues
   - Notify admin of problems

---

## Troubleshooting

### Can't Login

**Problem:** "Invalid username or password" error

**Solutions:**
1. Check your username (case-sensitive)
2. Check your password
3. Try the default admin account:
   - Username: `admin`
   - Password: `admin`
4. Clear browser cache
5. Try different browser

---

### Tasks Not Showing

**Problem:** Dashboard shows 0 tasks but you created some

**Solutions:**
1. Check if you're viewing the right account
2. Click "Show All" button if filtered
3. Refresh the page (F5)
4. Check if tasks were assigned to you
5. Logout and login again

---

### Email Not Received

**Problem:** Didn't receive task assignment email

**Solutions:**
1. Check spam/junk folder
2. Verify your email in user profile (ask admin)
3. Check internet connection
4. Contact admin

---

### Can't Edit/Delete Task

**Problem:** Edit and Delete buttons are disabled

**Reason:** Task status is "Completed"

**Solution:** Completed tasks are locked to preserve record

---

### Team Members Not Showing

**Problem:** Can't see team member dropdown

**Solutions:**
1. Make sure task is assigned to a team (team:X format)
2. Refresh the page
3. Check if team still exists (ask admin)

---

### Page Won't Load

**Problem:** Blank page or loading forever

**Solutions:**
1. Check if server is running
2. Verify URL: http://localhost:3000
3. Check browser console (F12) for errors
4. Clear browser cache
5. Try incognito/private mode

---

## FAQ

### General Questions

**Q: What browsers are supported?**
A: Chrome, Firefox, Edge, Safari (latest versions)

**Q: Can I use TMS on mobile?**
A: Yes, but desktop browser is recommended for best experience

**Q: Is my data secure?**
A: Data stored locally on server. Not suitable for sensitive information.

**Q: Can I change my password?**
A: Contact admin to reset password

### Account Questions

**Q: How do I become an admin?**
A: Only the system admin can change user roles

**Q: Can I delete my account?**
A: Contact admin to delete your account

**Q: I forgot my username, what do I do?**
A: Contact admin with your email address

### Task Questions

**Q: Can I assign a task to multiple people?**
A: Yes, create a team and assign the task to that team

**Q: What happens if I miss the due date?**
A: Task automatically becomes "Overdue" (red status)

**Q: Can I recover a deleted task?**
A: No, deletion is permanent

**Q: Can someone else edit my tasks?**
A: Only admins can edit any task. Regular users can only edit tasks they created.

**Q: Do I get notified when assigned a task?**
A: Yes, you receive an email with task details

**Q: Can I set recurring tasks?**
A: Not currently available

### Team Questions

**Q: Who can create teams?**
A: Only admins can create and manage teams

**Q: Can I be on multiple teams?**
A: Yes, you can be a member of many teams

**Q: What happens to tasks when a team is deleted?**
A: Tasks remain but team name might not show correctly

**Q: Can team members see each other's tasks?**
A: Team members can only see tasks assigned to them or the team

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Tab | Move to next field |
| Shift + Tab | Move to previous field |
| Enter | Submit form |
| Esc | Close modal |
| F5 | Refresh page |
| Ctrl + Click | Multi-select (teams dropdown) |

---

## Getting Help

**Need assistance?**

1. **Read this guide** - Most questions are answered here

2. **Contact Admin**
   - Use Contact form
   - Email: rmsh9292@gmail.com

3. **Check Status**
   - Server running: http://localhost:3000
   - Look for error messages

---

## Quick Reference

### Task Statuses
- 🟡 **In Progress** - Currently working on it
- 🟢 **Completed** - Finished (locked)
- 🔴 **Overdue** - Past due date

### Task Priorities
- 🔴 **High** - Urgent, do first
- 🔵 **Medium** - Important but not urgent
- ⚪ **Low** - Nice to have

### User Roles
- 👑 **Admin** - Full system access
- 👤 **User** - Standard access

---

## Contact & Support

**Email:** rmsh9292@gmail.com

**System URL:** http://localhost:3000

**Documentation:**
- README.md - System overview
- API_DOCUMENTATION.md - Technical API reference
- USER_GUIDE.md - This guide

---

**Last Updated:** October 11, 2025

**Version:** 1.0.0

---

*Thank you for using TMS - Task Management System!*
