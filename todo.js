// To-Do List Functionality
class TodoList {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.taskInput = document.getElementById('taskInput');
        this.taskList = document.getElementById('taskList');
        this.todoForm = document.getElementById('todoForm');
        
        this.init();
    }
    
    init() {
        this.todoForm.addEventListener('submit', (e) => this.addTask(e));
        this.renderTasks();
    }
    
    addTask(e) {
        e.preventDefault();
        const taskText = this.taskInput.value.trim();
        
        if (taskText) {
            const task = {
                id: Date.now(),
                text: taskText,
                completed: false,
                createdAt: new Date().toLocaleDateString()
            };
            
            this.tasks.push(task);
            this.saveTasks();
            this.renderTasks();
            this.taskInput.value = '';
            
            // Show success message
            this.showMessage('Task added successfully!', 'success');
        }
    }
    
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
        }
    }
    
    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.renderTasks();
        this.showMessage('Task deleted!', 'info');
    }
    
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
    
    renderTasks() {
        if (this.tasks.length === 0) {
            this.taskList.innerHTML = '<p class="no-tasks">No tasks yet. Add your first task above!</p>';
            return;
        }
        
        this.taskList.innerHTML = this.tasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <div class="task-content">
                    <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="todoList.toggleTask(${task.id})">
                    <span class="task-text">${task.text}</span>
                    <span class="task-date">${task.createdAt}</span>
                </div>
                <button class="delete-btn" onclick="todoList.deleteTask(${task.id})">×</button>
            </div>
        `).join('');
    }
    
    showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Initialize the to-do list when the page loads
let todoList;
document.addEventListener('DOMContentLoaded', () => {
    todoList = new TodoList();
}); 