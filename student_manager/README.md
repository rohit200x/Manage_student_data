Student Data Manager - React Application(Rohit Shendurkar)
Overview
A React-based student data management application that allows users to:

Add, view, edit, and delete student records

Search students with fuzzy matching (1 character tolerance)

Sort and filter student data

Toggle between light and dark modes

Persist data using localStorage

Features
Core Functionality
Student Form: Add or edit student records with validation

Data Table: View all student records with edit/delete actions

Search: Fuzzy search by roll number or name (accent-insensitive, 1 typo tolerance)

Sorting: Sort by name or CGPA (ascending/descending)

Filtering: Filter by department and year

Dark Mode: System-aware theme switching with manual toggle

Technical Highlights
Pure React implementation (no external UI libraries)

Custom fuzzy search algorithm (no external libraries)

Responsive design

Accessible UI components

localStorage persistence

Comprehensive form validation

Installation
Clone the repository:

bash
git clone https://github.com/your-username/student-data-manager.git
Navigate to the project directory:

bash
cd student_manager
Install dependencies:

bash
npm install
Usage
Start the development server:

bash
npm start
Open http://localhost:3000 in your browser

Project Structure
text
student-data-manager/
├── public/               # Static files
├── src/
│   ├── components/       # React components
│   │   ├── StudentForm.js
│   │   ├── StudentTable.js
│   │   └── SearchSortFilter.js
│   ├── utils/            # Utility functions
│   │   └── searchUtils.js
│   ├── App.js            # Main application component
│   ├── App.css           # Main styles
│   └── index.js          # Entry point
├── package.json          # Project dependencies
└── README.md             # Project documentation
Dependencies
React 18.2.0

React DOM 18.2.0

React Scripts 5.0.1

Testing
The application includes built-in tests for the fuzzy search functionality. Click the "Run Tests" button to verify:

Name normalization (accent removal and case insensitivity)

Fuzzy matching with 1 character tolerance

Edge cases for search matching

Deployment
To build the app for production:

bash
npm run build
You can deploy the contents of the build folder to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

Future Enhancements
Pagination for large datasets

Export/import functionality

Additional sorting options

Enhanced accessibility features

Multi-language support

License
This project is open-source and available under the MIT License.