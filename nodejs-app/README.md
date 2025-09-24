# Todo List App 📝

A modern, interactive todo list application built with Node.js, Express, and vanilla JavaScript.

## Features ✨

- **Add Tasks**: Create new todo items with a clean, intuitive interface
- **Mark Complete**: Check off completed tasks with visual feedback
- **Edit Tasks**: Click the edit button to modify existing tasks
- **Filter Views**: View all tasks, only active tasks, or only completed tasks
- **Delete Tasks**: Remove individual tasks with confirmation
- **Clear Completed**: Bulk delete all completed tasks
- **Statistics**: Real-time stats showing total, active, and completed tasks
- **Persistent Storage**: Tasks are saved in browser localStorage
- **Responsive Design**: Works great on desktop and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations

## Getting Started 🚀

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. Navigate to the project directory:
   ```bash
   cd nodejs-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Open your browser and go to:
   ```
   http://localhost:3000
   ```

### Development Mode

For development with auto-restart on file changes:

```bash
npm run dev
```

## Project Structure 📁

```
nodejs-app/
├── server.js              # Express server
├── package.json           # Dependencies and scripts
├── README.md              # This file
└── public/                # Static files
    ├── index.html         # Main HTML file
    ├── styles.css         # CSS styles
    └── script.js          # JavaScript functionality
```

## API Endpoints 🔌

- `GET /` - Serves the main todo list application
- `GET /api/health` - Health check endpoint

## Technologies Used 🛠️

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Icons**: Font Awesome
- **Storage**: Browser localStorage

## Features in Detail 📋

### Task Management
- Add new tasks with the input field and "Add Task" button
- Press Enter in the input field as a shortcut to add tasks
- Tasks are limited to 100 characters for better organization

### Task Operations
- **Complete**: Click the circular checkbox to mark tasks as done
- **Edit**: Click the edit (pencil) icon to modify task text
- **Delete**: Click the trash icon to remove individual tasks

### Filtering and Views
- **All**: Shows all tasks regardless of status
- **Active**: Shows only incomplete tasks
- **Completed**: Shows only finished tasks

### Bulk Operations
- **Clear Completed**: Remove all completed tasks at once
- Confirmation dialog prevents accidental deletions

### Statistics Dashboard
- Real-time counters for total, active, and completed tasks
- Visual feedback helps track productivity

### User Experience
- Smooth animations and transitions
- Toast notifications for user feedback
- Responsive design for all screen sizes
- Dark mode support (follows system preference)
- Keyboard shortcuts (Enter to add, Escape to cancel edit)

## Customization 🎨

### Changing Colors
Edit the CSS variables in `public/styles.css` to customize the color scheme:

```css
/* Example: Change primary gradient */
background: linear-gradient(135deg, #your-color1, #your-color2);
```

### Adding Features
The application is built with a modular JavaScript class structure, making it easy to extend:

- Add new methods to the `TodoApp` class
- Extend the data model to include due dates, priorities, etc.
- Add new API endpoints in `server.js`

## Browser Support 🌐

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance 📊

- Lightweight: ~50KB total bundle size
- Fast loading: Optimized CSS and JavaScript
- Efficient: Uses localStorage for instant data access
- Scalable: Handles hundreds of tasks smoothly

## Contributing 🤝

Feel free to submit issues and enhancement requests!

## License 📄

This project is licensed under the MIT License.

---

**Happy task managing! 🎯**
