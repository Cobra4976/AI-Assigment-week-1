# ICT & Automotive E-Learning Platform

A simple, responsive mini e-learning platform built with HTML, CSS, and JavaScript. This platform features courses focused on ICT (Information and Communication Technology) and Automotive subjects.

## 🌟 Features

- **Course Catalog**: Browse 6 different courses across ICT and Automotive categories
- **Course Details**: View detailed lesson breakdown for each course
- **Progress Tracking**: Visual progress bar showing course completion status
- **Mark as Complete**: Button to mark courses as completed
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects and transitions for better user experience
- **Clean UI**: Modern, professional design with gradient colors

## 📚 Available Courses

### ICT Courses
1. **Introduction to Programming** - 6 weeks
   - Learn JavaScript fundamentals, variables, functions, and control structures

2. **Web Development Basics** - 8 weeks
   - Master HTML, CSS, and JavaScript to build modern websites

3. **Database Management** - 6 weeks
   - Understand database design, SQL queries, and data management

### Automotive Courses
4. **Automotive Electrical Systems** - 10 weeks
   - Learn about electrical circuits, wiring, and diagnostic procedures

5. **Engine Performance and Tuning** - 12 weeks
   - Master engine diagnostics, performance tuning, and emission control

6. **Automotive Brake Systems** - 8 weeks
   - Comprehensive training on brake system components and repair

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A text editor (VS Code, Sublime Text, Notepad++, etc.)

### Installation

1. **Create a project folder**
   ```
   mkdir elearning-platform
   cd elearning-platform
   ```

2. **Create three files in the folder:**
   - `index.html`
   - `styles.css`
   - `script.js`

3. **Copy the code:**
   - Copy the HTML code into `index.html`
   - Copy the CSS code into `styles.css`
   - Copy the JavaScript code into `script.js`

4. **Open the application:**
   - Double-click `index.html` or right-click and select "Open with Browser"
   - Alternatively, use a local server (like Live Server extension in VS Code)

## 📁 Project Structure

```
elearning-platform/
│
├── index.html          # Main HTML structure
├── styles.css          # Styling and design
└── script.js           # JavaScript functionality
```

## 💻 Usage

### Browsing Courses
- The home page displays all available courses in a grid layout
- Each course card shows:
  - Course title
  - Brief description
  - Duration
  - Completion status

### Viewing Course Details
- Click on any course card to view detailed information
- Course detail page includes:
  - Complete lesson list with durations
  - Progress bar (0% or 100%)
  - Back button to return to course catalog
  - "Mark as Completed" button

### Marking Courses Complete
- Click the "Mark Course as Completed" button on the course detail page
- Progress bar will update to 100%
- Course status badge will change to "Completed"
- Button will be disabled after completion

### Navigation
- Use the "← Back to Courses" button to return to the home page
- Click on any course card to view its details

## 🎨 Design Features

- **Color Scheme**: Purple gradient theme (#667eea to #764ba2)
- **Responsive Grid**: Automatically adjusts to screen size
- **Hover Effects**: 
  - Course cards lift and show enhanced shadow
  - Buttons scale and change color
  - Smooth transitions on all interactive elements
- **Status Badges**: Color-coded completion indicators
  - Green: Completed
  - Gray: Not Started

## 🔧 Customization

### Adding New Courses
Edit the `courses` array in `script.js`:

```javascript
{
    id: 7,
    title: "Your Course Title",
    category: "ICT or Automotive",
    description: "Course description here",
    duration: "X weeks",
    lessons: [
        { title: "Lesson 1", duration: "60 min" },
        { title: "Lesson 2", duration: "90 min" }
    ],
    completed: false
}
```

### Changing Colors
Modify the color variables in `styles.css`:
- Header gradient: `background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);`
- Progress bar: Same gradient as header
- Button colors: `background: #667eea;`

### Adjusting Layout
- Grid columns: Change `grid-template-columns` in `.course-grid`
- Card spacing: Modify `gap` property
- Padding and margins: Adjust spacing values throughout `styles.css`

## 🌐 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📱 Responsive Breakpoints

- **Desktop**: Full grid layout (multiple columns)
- **Tablet**: Adjusted grid (fewer columns)
- **Mobile** (< 768px): Single column layout

## ⚠️ Known Limitations

- Course progress is stored in memory only (resets on page refresh)
- No backend integration
- No user authentication
- Progress is binary (0% or 100% only)
- No video or interactive content within lessons

## 🔮 Future Enhancements

- [ ] Individual lesson completion tracking
- [ ] User authentication and profiles
- [ ] Backend integration for data persistence
- [ ] Search and filter functionality
- [ ] Categories filter (ICT vs Automotive)
- [ ] Certificate generation upon completion
- [ ] Video lesson integration
- [ ] Quiz and assessment features
- [ ] Discussion forum
- [ ] Course ratings and reviews

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a mini e-learning platform demonstration project.

## 📞 Support

For questions or issues, please refer to the code comments or create an issue in the project repository.

---

**Happy Learning! 🎓**
