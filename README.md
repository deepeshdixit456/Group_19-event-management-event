# Group19_Event-Management-System

## Project Overview
This Event Management System is designed to streamline the planning, organization, and execution of events. The system provides a comprehensive platform for managing event details, attendees, schedules, and resources efficiently.

## Team Information
- **Team Name:** Group 19
- **Project Name:** Event Management System

## Purpose
The Event Management System aims to:
- Simplify event planning and coordination
- Centralize event information and resources
- Enable efficient attendee management
- Provide real-time event updates and notifications
- Track event budgets and expenses
- Generate reports and analytics for event performance

## Features
- **Event Creation & Management:** Create, edit, and delete events with detailed information
- **Attendee Registration:** Manage attendee registrations and track participation
- **Schedule Management:** Create and manage event schedules and timelines
- **Resource Allocation:** Track and allocate resources for events
- **Notifications:** Send automated reminders and updates to participants
- **Reporting:** Generate comprehensive reports on event metrics

## Technology Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js / Python (to be determined)
- **Database:** MySQL / PostgreSQL (to be determined)
- **Version Control:** Git & GitHub

## Setup Instructions

### Prerequisites
Before you begin, ensure you have the following installed:
- Git (latest version)
- Node.js (v14.x or higher) or Python (v3.8 or higher)
- A code editor (VS Code recommended)
- Database system (MySQL or PostgreSQL)

### Installation Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/[your-username]/group19_event-management-system.git
   cd group19_event-management-system
   ```

2. **Install Dependencies**
   
   For Node.js projects:
   ```bash
   npm install
   ```
   
   For Python projects:
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment Variables**
   - Copy `.env.example` to `.env`
   - Update the configuration with your database credentials and other settings

4. **Set Up Database**
   - Create a new database for the project
   - Run migration scripts to set up tables
   ```bash
   # Example for Node.js
   npm run migrate
   
   # Example for Python
   python manage.py migrate
   ```

5. **Run the Application**
   
   For Node.js:
   ```bash
   npm start
   ```
   
   For Python:
   ```bash
   python app.py
   ```

6. **Access the Application**
   - Open your browser and navigate to `http://localhost:3000` (or specified port)

## Project Structure
```
group19_event-management-system/
├── README.md
├── .gitignore
├── package.json / requirements.txt
├── src/
│   ├── controllers/
│   ├── models/
│   ├── views/
│   └── routes/
├── public/
│   ├── css/
│   ├── js/
│   └── images/
├── config/
└── tests/
```

## Contributing
This is a team project for Group 19. All team members should:
1. Create a feature branch for new work
2. Commit changes with descriptive messages
3. Create pull requests for review
4. Follow the established coding standards

## Development Workflow
1. Pull the latest changes from main branch
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m "Description of changes"`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Create a pull request for review

## Version History
- **v0.1.0** - Initial setup and project structure
- **v0.2.0** - Progress update with core features
- **v1.0.0** - Final version with complete functionality

## License
This project is created for educational purposes as part of Group 19's coursework.

## Contact
For questions or support, please contact the Group 19 team members.

---
**Last Updated:** November 23, 2025
