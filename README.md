# To-Do List Application

A modern, responsive to-do list application built with vanilla HTML, CSS, and JavaScript. This application provides a clean and intuitive interface for managing daily tasks with persistent storage and smooth animations.

## Features

- **Task Management**: Add, complete, and delete tasks with a single click
- **Persistent Storage**: Tasks are automatically saved to browser localStorage
- **Real-time Updates**: Instant UI updates without page reload
- **Keyboard Shortcuts**: Press Enter to add tasks, Ctrl/Cmd+K to focus input
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Accessibility**: Full ARIA labels and keyboard navigation support
- **Visual Feedback**: Toast notifications and smooth animations
- **Task Statistics**: Live count of total and completed tasks
- **Input Validation**: Prevents empty tasks and limits character count

## Technologies Used

| File | Technology | Description |
|------|------------|-------------|
| index.html | HTML5 | Semantic structure with accessibility features |
| styles.css | CSS3 | Modern styling with animations and responsive design |
| script.js | Vanilla JavaScript | Complete application logic without frameworks |

## Project Structure

```
elevate-labss-task-2/
|-- index.html          # Main HTML structure
|-- styles.css          # Complete styling and animations
|-- script.js           # Application logic and functionality
|-- README.md           # Project documentation
```

## Getting Started

## Live project 
https://elevate-labss-task-2.vercel.app/

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start managing your tasks immediately

### Local Development

For local development with a web server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## Usage

### Adding Tasks
1. Type your task in the input field
2. Press Enter or click the "Add Task" button
3. Tasks appear at the top of the list

### Managing Tasks
- **Complete Task**: Click the checkbox or task text to toggle completion
- **Delete Task**: Click the red remove button (X) on the right
- **Keyboard Navigation**: Use Tab to navigate, Enter/Space to toggle tasks

### Keyboard Shortcuts
- `Enter`: Add new task when input is focused
- `Ctrl/Cmd + K`: Focus on task input
- `Escape`: Clear input and remove focus
- `Tab`: Navigate between interactive elements

## Technical Implementation

### Core Functions

- `addTask()`: Validates and adds new tasks to the list
- `toggleTask()`: Marks tasks as complete/incomplete
- `removeTask()`: Deletes tasks with animation
- `renderTasks()`: Updates the UI to reflect current state
- `saveTasksToStorage()`: Persists data to localStorage
- `loadTasksFromStorage()`: Retrieves saved tasks on page load

### Data Structure

Each task is stored as an object:
```javascript
{
    id: number,           // Unique identifier
    text: string,         // Task content
    completed: boolean,   // Completion status
    createdAt: string     // ISO timestamp
}
```

### Storage

Tasks are automatically saved to browser localStorage under:
- `todoTasks`: Array of task objects
- `taskIdCounter`: Next available task ID

## Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 60+ | Full |
| Firefox | 55+ | Full |
| Safari | 12+ | Full |
| Edge | 79+ | Full |

## Performance Features

- **Efficient DOM Manipulation**: Minimal reflows and repaints
- **Event Delegation**: Optimized event handling
- **CSS Animations**: Hardware-accelerated transitions
- **LocalStorage Caching**: Fast data persistence
- **Lazy Loading**: Tasks render only when needed

## Security Considerations

- **XSS Prevention**: HTML content is properly escaped
- **Input Validation**: Tasks limited to 100 characters
- **Safe Storage**: Only client-side localStorage used
- **No External Dependencies**: Reduced attack surface

## Live Link

| Environment | URL |
|-------------|-----|
| Local Development | `file:///path/to/project/index.html` |
| Local Server | `http://localhost:8000` |
| Production (when deployed) | To be configured |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Future Enhancements

- Task categories and tags
- Due dates and reminders
- Task priority levels
- Search and filter functionality
- Export/import capabilities
- Dark mode theme
- Multi-language support

## Contact

For questions, suggestions, or issues, please create an issue in the project repository.
