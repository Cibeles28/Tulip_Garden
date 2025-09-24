// Todo List Application JavaScript

class TodoApp {
    constructor() {
        this.todos = this.loadTodos();
        this.currentFilter = 'all';
        this.editingId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.render();
    }

    initializeElements() {
        this.todoInput = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.todoList = document.getElementById('todoList');
        this.emptyState = document.getElementById('emptyState');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.clearCompletedBtn = document.getElementById('clearCompleted');
        
        // Stats elements
        this.totalTasksEl = document.getElementById('totalTasks');
        this.activeTasksEl = document.getElementById('activeTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
    }

    bindEvents() {
        // Add todo events
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });

        // Filter events
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // Clear completed event
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());

        // Auto-save on page unload
        window.addEventListener('beforeunload', () => this.saveTodos());
    }

    addTodo() {
        const text = this.todoInput.value.trim();
        
        if (!text) {
            this.showInputError('Please enter a task!');
            return;
        }

        if (text.length > 100) {
            this.showInputError('Task is too long! Maximum 100 characters.');
            return;
        }

        const todo = {
            id: Date.now().toString(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.unshift(todo);
        this.todoInput.value = '';
        this.saveTodos();
        this.render();
        
        // Show success feedback
        this.showSuccessMessage('Task added successfully!');
    }

    deleteTodo(id) {
        const todoElement = document.querySelector(`[data-id="${id}"]`);
        
        if (todoElement) {
            todoElement.classList.add('removing');
            setTimeout(() => {
                this.todos = this.todos.filter(todo => todo.id !== id);
                this.saveTodos();
                this.render();
            }, 300);
        }
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            todo.completedAt = todo.completed ? new Date().toISOString() : null;
            this.saveTodos();
            this.render();
        }
    }

    editTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (!todo) return;

        const todoElement = document.querySelector(`[data-id="${id}"]`);
        const textElement = todoElement.querySelector('.todo-text');
        
        if (this.editingId === id) {
            // Save edit
            const newText = textElement.textContent.trim();
            if (newText && newText !== todo.text) {
                todo.text = newText;
                todo.updatedAt = new Date().toISOString();
                this.saveTodos();
            }
            this.editingId = null;
            this.render();
        } else {
            // Start edit
            this.editingId = id;
            textElement.contentEditable = true;
            textElement.focus();
            
            // Select all text
            const range = document.createRange();
            range.selectNodeContents(textElement);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);

            // Handle enter key to save
            textElement.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.editTodo(id);
                }
            });

            // Handle escape key to cancel
            textElement.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.editingId = null;
                    this.render();
                }
            });
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active filter button
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.render();
    }

    clearCompleted() {
        const completedCount = this.todos.filter(todo => todo.completed).length;
        
        if (completedCount === 0) {
            this.showMessage('No completed tasks to clear!', 'info');
            return;
        }

        if (confirm(`Are you sure you want to delete ${completedCount} completed task(s)?`)) {
            this.todos = this.todos.filter(todo => !todo.completed);
            this.saveTodos();
            this.render();
            this.showSuccessMessage(`${completedCount} completed task(s) cleared!`);
        }
    }

    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'active':
                return this.todos.filter(todo => !todo.completed);
            case 'completed':
                return this.todos.filter(todo => todo.completed);
            default:
                return this.todos;
        }
    }

    render() {
        const filteredTodos = this.getFilteredTodos();
        
        // Clear current list
        this.todoList.innerHTML = '';
        
        // Show/hide empty state
        if (filteredTodos.length === 0) {
            this.emptyState.classList.remove('hidden');
            this.updateEmptyStateMessage();
        } else {
            this.emptyState.classList.add('hidden');
        }
        
        // Render todos
        filteredTodos.forEach(todo => {
            const todoElement = this.createTodoElement(todo);
            this.todoList.appendChild(todoElement);
        });
        
        // Update stats
        this.updateStats();
        
        // Update clear button visibility
        const hasCompleted = this.todos.some(todo => todo.completed);
        this.clearCompletedBtn.style.display = hasCompleted ? 'inline-flex' : 'none';
    }

    createTodoElement(todo) {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;
        
        const isEditing = this.editingId === todo.id;
        
        li.innerHTML = `
            <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" 
                 onclick="app.toggleTodo('${todo.id}')">
                ${todo.completed ? '<i class="fas fa-check"></i>' : ''}
            </div>
            <span class="todo-text" ${isEditing ? 'contenteditable="true"' : ''}>${todo.text}</span>
            <div class="todo-actions">
                <button class="action-btn edit-btn" onclick="app.editTodo('${todo.id}')" 
                        title="${isEditing ? 'Save' : 'Edit'}">
                    <i class="fas fa-${isEditing ? 'save' : 'edit'}"></i>
                </button>
                <button class="action-btn delete-btn" onclick="app.deleteTodo('${todo.id}')" 
                        title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        return li;
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(todo => todo.completed).length;
        const active = total - completed;
        
        this.totalTasksEl.textContent = total;
        this.activeTasksEl.textContent = active;
        this.completedTasksEl.textContent = completed;
    }

    updateEmptyStateMessage() {
        const emptyStateContent = this.emptyState.querySelector('h3');
        const emptyStateDesc = this.emptyState.querySelector('p');
        
        switch (this.currentFilter) {
            case 'active':
                emptyStateContent.textContent = 'No active tasks!';
                emptyStateDesc.textContent = 'All your tasks are completed. Great job!';
                break;
            case 'completed':
                emptyStateContent.textContent = 'No completed tasks!';
                emptyStateDesc.textContent = 'Complete some tasks to see them here.';
                break;
            default:
                emptyStateContent.textContent = 'No tasks yet!';
                emptyStateDesc.textContent = 'Add your first task above to get started.';
        }
    }

    showInputError(message) {
        this.todoInput.style.borderColor = '#dc3545';
        this.showMessage(message, 'error');
        
        setTimeout(() => {
            this.todoInput.style.borderColor = '#e1e5e9';
        }, 3000);
    }

    showSuccessMessage(message) {
        this.showMessage(message, 'success');
    }

    showMessage(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        // Add styles for toast
        Object.assign(toast.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 20px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '1000',
            animation: 'slideInRight 0.3s ease',
            maxWidth: '300px'
        });
        
        // Set background color based on type
        switch (type) {
            case 'success':
                toast.style.background = '#28a745';
                break;
            case 'error':
                toast.style.background = '#dc3545';
                break;
            default:
                toast.style.background = '#17a2b8';
        }
        
        document.body.appendChild(toast);
        
        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    loadTodos() {
        try {
            const saved = localStorage.getItem('todoApp_todos');
            return saved ? JSON.parse(saved) : this.getDefaultTodos();
        } catch (error) {
            console.error('Error loading todos:', error);
            return this.getDefaultTodos();
        }
    }

    saveTodos() {
        try {
            localStorage.setItem('todoApp_todos', JSON.stringify(this.todos));
        } catch (error) {
            console.error('Error saving todos:', error);
            this.showMessage('Failed to save tasks!', 'error');
        }
    }

    getDefaultTodos() {
        return [
            {
                id: '1',
                text: 'Welcome to your Todo List! 🎉',
                completed: false,
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                text: 'Click the checkbox to mark tasks as complete',
                completed: false,
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                text: 'Use the edit button to modify tasks',
                completed: false,
                createdAt: new Date().toISOString()
            }
        ];
    }
}

// Add CSS for toast animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new TodoApp();
    console.log('🚀 Todo List App initialized successfully!');
});
