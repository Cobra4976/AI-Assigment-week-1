// Course Data
const courses = [
    {
        id: 1,
        title: "Introduction to Programming",
        category: "ICT",
        description: "Learn the fundamentals of programming with JavaScript, including variables, functions, and control structures.",
        duration: "6 weeks",
        lessons: [
            { title: "Getting Started with Programming", duration: "45 min" },
            { title: "Variables and Data Types", duration: "60 min" },
            { title: "Control Structures and Loops", duration: "75 min" },
            { title: "Functions and Scope", duration: "60 min" },
            { title: "Arrays and Objects", duration: "90 min" },
            { title: "Final Project", duration: "120 min" }
        ],
        completed: false
    },
    {
        id: 2,
        title: "Web Development Basics",
        category: "ICT",
        description: "Master HTML, CSS, and JavaScript to build modern, responsive websites from scratch.",
        duration: "8 weeks",
        lessons: [
            { title: "HTML Fundamentals", duration: "60 min" },
            { title: "CSS Styling and Layout", duration: "90 min" },
            { title: "Responsive Design", duration: "75 min" },
            { title: "JavaScript DOM Manipulation", duration: "90 min" },
            { title: "Forms and Validation", duration: "60 min" },
            { title: "Building Your First Website", duration: "120 min" }
        ],
        completed: false
    },
    {
        id: 3,
        title: "Database Management",
        category: "ICT",
        description: "Understand database design, SQL queries, and data management for modern applications.",
        duration: "6 weeks",
        lessons: [
            { title: "Introduction to Databases", duration: "45 min" },
            { title: "SQL Basics and Queries", duration: "75 min" },
            { title: "Database Design and Normalization", duration: "90 min" },
            { title: "Advanced SQL Operations", duration: "90 min" },
            { title: "Database Security", duration: "60 min" },
            { title: "Real-world Project", duration: "120 min" }
        ],
        completed: false
    },
    {
        id: 4,
        title: "Automotive Electrical Systems",
        category: "Automotive",
        description: "Learn about automotive electrical circuits, wiring, and diagnostic procedures.",
        duration: "10 weeks",
        lessons: [
            { title: "Basic Electrical Theory", duration: "60 min" },
            { title: "Automotive Batteries and Charging", duration: "75 min" },
            { title: "Starting Systems", duration: "90 min" },
            { title: "Lighting Systems", duration: "75 min" },
            { title: "Wiring Diagrams", duration: "90 min" },
            { title: "Diagnostic Tools and Troubleshooting", duration: "120 min" }
        ],
        completed: false
    },
    {
        id: 5,
        title: "Engine Performance and Tuning",
        category: "Automotive",
        description: "Master engine diagnostics, performance tuning, and emission control systems.",
        duration: "12 weeks",
        lessons: [
            { title: "Engine Fundamentals", duration: "75 min" },
            { title: "Fuel Systems", duration: "90 min" },
            { title: "Ignition Systems", duration: "90 min" },
            { title: "Emission Control Systems", duration: "90 min" },
            { title: "Engine Diagnostics", duration: "120 min" },
            { title: "Performance Tuning", duration: "120 min" }
        ],
        completed: false
    },
    {
        id: 6,
        title: "Automotive Brake Systems",
        category: "Automotive",
        description: "Comprehensive training on brake system components, maintenance, and repair.",
        duration: "8 weeks",
        lessons: [
            { title: "Brake System Basics", duration: "60 min" },
            { title: "Disc Brake Systems", duration: "75 min" },
            { title: "Drum Brake Systems", duration: "75 min" },
            { title: "Anti-lock Braking Systems (ABS)", duration: "90 min" },
            { title: "Brake Maintenance and Repair", duration: "90 min" },
            { title: "Brake System Diagnostics", duration: "90 min" }
        ],
        completed: false
    }
];

// Initialize course data from memory (not localStorage)
let courseData = [...courses];

// DOM Elements
const homePage = document.getElementById('homePage');
const courseDetail = document.getElementById('courseDetail');
const courseList = document.getElementById('courseList');
const backBtn = document.getElementById('backBtn');
const completeBtn = document.getElementById('completeBtn');

// Current course tracking
let currentCourseId = null;

// Initialize App
function init() {
    renderCourses();
    backBtn.addEventListener('click', showHomePage);
    completeBtn.addEventListener('click', markCourseComplete);
}

// Render all courses
function renderCourses() {
    courseList.innerHTML = '';
    courseData.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.onclick = () => showCourseDetail(course.id);
        
        const statusClass = course.completed ? 'status-completed' : 'status-not-started';
        const statusText = course.completed ? 'Completed' : 'Not Started';
        
        courseCard.innerHTML = `
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-meta">
                <span class="course-duration">📚 ${course.duration}</span>
                <span class="course-status ${statusClass}">${statusText}</span>
            </div>
        `;
        
        courseList.appendChild(courseCard);
    });
}

// Show course detail
function showCourseDetail(courseId) {
    currentCourseId = courseId;
    const course = courseData.find(c => c.id === courseId);
    
    if (!course) return;
    
    // Update course title
    document.getElementById('courseTitle').textContent = course.title;
    
    // Update progress
    updateProgress(course);
    
    // Render lessons
    const lessonList = document.getElementById('lessonList');
    lessonList.innerHTML = '';
    
    course.lessons.forEach((lesson, index) => {
        const lessonItem = document.createElement('div');
        lessonItem.className = 'lesson-item';
        lessonItem.innerHTML = `
            <div class="lesson-number">${index + 1}</div>
            <div class="lesson-info">
                <h4>${lesson.title}</h4>
                <p>Duration: ${lesson.duration}</p>
            </div>
        `;
        lessonList.appendChild(lessonItem);
    });
    
    // Update complete button
    if (course.completed) {
        completeBtn.textContent = 'Course Completed ✓';
        completeBtn.disabled = true;
    } else {
        completeBtn.textContent = 'Mark Course as Completed';
        completeBtn.disabled = false;
    }
    
    // Show detail page
    homePage.classList.add('hidden');
    courseDetail.classList.remove('hidden');
}

// Update progress bar
function updateProgress(course) {
    const progress = course.completed ? 100 : 0;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = progress + '% Complete';
}

// Mark course as complete
function markCourseComplete() {
    const course = courseData.find(c => c.id === currentCourseId);
    
    if (course && !course.completed) {
        course.completed = true;
        showCourseDetail(currentCourseId);
    }
}

// Show home page
function showHomePage() {
    courseDetail.classList.add('hidden');
    homePage.classList.remove('hidden');
    renderCourses();
}

// Initialize on page load
init();