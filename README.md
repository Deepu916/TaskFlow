# TaskFlow
A responsive task management dashboard built using HTML, Tailwind CSS, JavaScript, and TypeScript.

## Features
1. Create, edit, and delete tasks.
2. Search tasks by title.
3. Filter tasks by status and priority.
4. Sort tasks by due date in ascending and descending order.
5. Store tasks using Local Storage.
6. Display task statistics (Pending, In Progress, Completed, and Total).
7. Validate task details.
8. Responsive dashboard layout.
9. Light and dark theme with preference persistence using Local Storage.

## Technologies Used
1. HTML5
2. Tailwind CSS
3. JavaScript (ES6+)
4. TypeScript
5. Browser Local Storage
6. Git and GitHub

## Project Structure

TaskFlow/
├── index.html
├── src/
│   ├── js/
│   │   ├── app.js
│   │   └── taskLogic.js
│   └── ts/
│       └── taskLogic.ts
├── screenshots/
└── README.md


## How to Run
1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Open index.html using the Live Server extension.
4. Start managing your tasks using the dashboard.

## TypeScript Logic

The task logic is implemented in TypeScript and compiled into JavaScript ES modules, which are imported into the main application.

## Data Persistence

Task information and theme preferences are stored in the browser's Local Storage. This allows tasks and the selected light or dark theme to remain available after refreshing the page.

## Git Branching and Workflow 

The project follows a feature-based Git branching workflow to organize development and maintain a stable codebase.

### Branches

1. main – Final stable project version.
2. develop – Integration and development branch.
3. feature/layout – HTML and Tailwind CSS implementation.
4. feature/task-crud – Task creation, editing, and deletion.
5. feature/typescript-logic – TypeScript implementation.
6. feature/storage-filters – Local Storage, searching, filtering and due date sorting.

## Workflow

1. Created the project structure in the main branch.
2. Created the develop branch for integrating features.
3. Created separate feature branches from develop for individual development tasks.
4. Implemented and committed changes in their respective feature branches.
5. Merged completed feature branches into develop.
6. Tested the integrated application in develop.
7. Maintained meaningful commit messages using Conventional Commits prefixes such as feat, fix, style, and docs.
8. Used main as the final stable project branch.

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Task Management
![Task Management](screenshots/task-management.png)

### Dark Mode
![Dark Mode](screenshots/dark-mode-dashboard.png)
![Dark Mode](screenshots/dark-mode-tasks.png)

### Responsive View

#### Mobile View
![Responsive View](screenshots/mobile-view-1.png)
![Responsive View](screenshots/mobile-view-2.png)
![Responsive View](screenshots/mobile-view-3.png)

#### Tablet View
![Responsive View](screenshots/tablet-view-1.png)
![Responsive View](screenshots/tablet-view-2.png)
![Responsive View](screenshots/tablet-view-3.png)