// DOM Elements
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const totalTasksSpan = document.getElementById('totalTasks');
const completedTasksSpan = document.getElementById('completedTasks');

// Task data storage
let tasks = [];
let taskIdCounter = 1;

// Initialize the app
function init() {
    // Load tasks from localStorage if available
    loadTasksFromStorage();
    
    // Add event listeners
    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', handleKeyPress);
    
    // Render initial tasks
    renderTasks();
    updateStats();
}

// Handle Enter key press in input
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        addTask();
    }
}

// Add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    // Validation
    if (taskText === '') {
        showError('Please enter a task');
        return;
    }
    
    if (taskText.length > 100) {
        showError('Task must be 100 characters or less');
        return;
    }
    
    // Create new task object
    const newTask = {
        id: taskIdCounter++,
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    // Add to tasks array
    tasks.unshift(newTask);
    
    // Clear input
    taskInput.value = '';
    taskInput.focus();
    
    // Update UI
    renderTasks();
    updateStats();
    saveTasksToStorage();
    
    // Success feedback
    showSuccess('Task added successfully!');
}

// Toggle task completion status
function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
        updateStats();
        saveTasksToStorage();
    }
}

// Remove a task
function removeTask(taskId) {
    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
    
    // Add removing animation
    if (taskElement) {
        taskElement.classList.add('removing');
        
        // Remove from array after animation
        setTimeout(() => {
            tasks = tasks.filter(t => t.id !== taskId);
            renderTasks();
            updateStats();
            saveTasksToStorage();
            showSuccess('Task removed!');
        }, 300);
    }
}

// Render all tasks
function renderTasks() {
    // Clear current tasks
    taskList.innerHTML = '';
    
    // Show/hide empty state
    if (tasks.length === 0) {
        emptyState.style.display = 'flex';
        return;
    } else {
        emptyState.style.display = 'none';
    }
    
    // Render each task
    tasks.forEach(task => {
        const taskElement = createTaskElement(task);
        taskList.appendChild(taskElement);
    });
}

// Create a task element
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.setAttribute('data-task-id', task.id);
    
    li.innerHTML = `
        <input 
            type="checkbox" 
            class="task-checkbox" 
            ${task.completed ? 'checked' : ''}
            aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}"
        >
        <span class="task-text" role="button" tabindex="0" aria-label="Toggle task completion">
            ${escapeHtml(task.text)}
        </span>
        <button 
            class="task-remove" 
            aria-label="Remove task"
            title="Remove task"
        >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    `;
    
    // Add event listeners
    const checkbox = li.querySelector('.task-checkbox');
    const taskText = li.querySelector('.task-text');
    const removeButton = li.querySelector('.task-remove');
    
    checkbox.addEventListener('change', () => toggleTask(task.id));
    taskText.addEventListener('click', () => toggleTask(task.id));
    taskText.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTask(task.id);
        }
    });
    removeButton.addEventListener('click', () => removeTask(task.id));
    
    return li;
}

// Update task statistics
function updateStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    
    totalTasksSpan.textContent = totalTasks;
    completedTasksSpan.textContent = completedTasks;
}

// Save tasks to localStorage
function saveTasksToStorage() {
    try {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
        localStorage.setItem('taskIdCounter', taskIdCounter.toString());
    } catch (error) {
        console.warn('Failed to save tasks to localStorage:', error);
    }
}

// Load tasks from localStorage
function loadTasksFromStorage() {
    try {
        const savedTasks = localStorage.getItem('todoTasks');
        const savedCounter = localStorage.getItem('taskIdCounter');
        
        if (savedTasks) {
            tasks = JSON.parse(savedTasks);
        }
        
        if (savedCounter) {
            taskIdCounter = parseInt(savedCounter, 10);
        }
    } catch (error) {
        console.warn('Failed to load tasks from localStorage:', error);
        // Reset to default values if loading fails
        tasks = [];
        taskIdCounter = 1;
    }
}

// Show success message
function showSuccess(message) {
    showToast(message, 'success');
}

// Show error message
function showError(message) {
    showToast(message, 'error');
}

// Show toast notification
function showToast(message, type = 'info') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // Add styles
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Set background color based on type
    if (type === 'success') {
        toast.style.background = '#48bb78';
    } else if (type === 'error') {
        toast.style.background = '#f56565';
    } else {
        toast.style.background = '#667eea';
    }
    
    // Add to DOM
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Add keyboard shortcuts
document.addEventListener('keydown', (event) => {
    // Ctrl/Cmd + K to focus input
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        taskInput.focus();
    }
    
    // Escape to blur input
    if (event.key === 'Escape' && document.activeElement === taskInput) {
        taskInput.blur();
        taskInput.value = '';
    }
});
