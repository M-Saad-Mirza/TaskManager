// Task Manager JavaScript

// DOM elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const filterAll = document.getElementById('filter-all');
const filterPending = document.getElementById('filter-pending');
const filterCompleted = document.getElementById('filter-completed');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Render tasks
function renderTasks() {
    taskList.innerHTML = '';
    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'completed') return task.completed;
        if (currentFilter === 'pending') return !task.completed;
        return true; // 'all'
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        if (task.completed) {
            li.classList.add('completed');
        }

        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} data-index="${tasks.indexOf(task)}">
            <span class="task-text">${task.text}</span>
            <button class="task-delete" data-index="${tasks.indexOf(task)}" aria-label="Delete task: ${task.text}">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

// Add task
function addTask(text) {
    const task = {
        text: text,
        completed: false
    };
    tasks.push(task);
    saveTasks();
    renderTasks();
    taskInput.value = '';
    taskInput.focus();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Toggle task completion
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Event listeners
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (text) {
        addTask(text);
    }
});

taskList.addEventListener('click', (e) => {
    if (e.target.classList.contains('task-delete')) {
        const index = parseInt(e.target.dataset.index);
        deleteTask(index);
    } else if (e.target.classList.contains('task-checkbox')) {
        const index = parseInt(e.target.dataset.index);
        toggleTask(index);
    }
});

// Keyboard navigation
taskList.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (e.target.classList.contains('task-checkbox')) {
            const index = parseInt(e.target.dataset.index);
            toggleTask(index);
        } else if (e.target.classList.contains('task-delete')) {
            const index = parseInt(e.target.dataset.index);
            deleteTask(index);
        }
    }
});

// Update filter buttons active state
function updateFilterButtons() {
    filterAll.classList.toggle('active', currentFilter === 'all');
    filterPending.classList.toggle('active', currentFilter === 'pending');
    filterCompleted.classList.toggle('active', currentFilter === 'completed');
}

// Filter event listeners
filterAll.addEventListener('click', () => {
    currentFilter = 'all';
    updateFilterButtons();
    renderTasks();
});

filterPending.addEventListener('click', () => {
    currentFilter = 'pending';
    updateFilterButtons();
    renderTasks();
});

filterCompleted.addEventListener('click', () => {
    currentFilter = 'completed';
    updateFilterButtons();
    renderTasks();
});

// Initialize
renderTasks();
updateFilterButtons();