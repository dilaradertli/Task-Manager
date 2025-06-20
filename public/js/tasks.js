// DOM Elements
const taskList = document.querySelector('.task-list');
const addTaskBtn = document.getElementById('add-task-btn');
const taskModal = document.getElementById('task-modal');
const closeModal = document.querySelector('.close');
const taskForm = document.getElementById('task-form');
const filterBtns = document.querySelectorAll('.filter-btn');
const pageLinks = document.querySelectorAll('[data-page]');
const pages = document.querySelectorAll('.page');


// Sample tasks data (in a real app, this would come from a database)
let tasks = [
    {
        id: 1,
        title: 'Proje taslağı oluştur.',
        description: 'Taslağı bitirin ve incelemeye gönder.',
        dueDate: '2025-06-15',
        priority: 'high',
        category: 'Work',
        completed: false
    },
    {
        id: 2,
        title: 'Market Alışverişi',
        description: 'Süt, yumurta, ekmek, meyve',
        dueDate: '2025-06-10',
        priority: 'medium',
        category: 'Personal',
        completed: true
    },
    {
        id: 3,
        title: 'Annemi Ara',
        description: 'Haftasonu plalarını konuş',
        dueDate: '2025-06-12',
        priority: 'low',
        category: 'Family',
        completed: false
    }

];

// Initialize the app
function init() {
    updateStatistics();
    renderCalendar();
    checkTaskNotifications();
    renderTasks();
    initTheme();
    setupEventListeners();
}
// Statistics functions
function updateStatistics() {
    // Task summary
    document.getElementById('total-tasks').textContent = tasks.length;
    document.getElementById('completed-tasks').textContent = tasks.filter(task => task.completed).length;
    document.getElementById('pending-tasks').textContent = tasks.filter(task => !task.completed).length;

    // Priority chart
    const priorityCounts = {
        high: tasks.filter(task => task.priority === 'high').length,
        medium: tasks.filter(task => task.priority === 'medium').length,
        low: tasks.filter(task => task.priority === 'low').length
    };

    // Category chart (group by category)
    const categories = {};
    tasks.forEach(task => {
        categories[task.category] = (categories[task.category] || 0) + 1;
    });

    // Create or update charts
    createPriorityChart(priorityCounts);
    createCategoryChart(categories);
    createCompletionChart();
}

function createPriorityChart(data) {
    const ctx = document.getElementById('priority-chart').getContext('2d');

    if (window.priorityChart) {
        window.priorityChart.destroy();
    }

    window.priorityChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['High', 'Medium', 'Low'],
            datasets: [{
                data: [data.high, data.medium, data.low],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.7)',
                    'rgba(245, 158, 11, 0.7)',
                    'rgba(59, 130, 246, 0.7)'
                ],
                borderColor: [
                    'rgba(239, 68, 68, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(59, 130, 246, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function createCategoryChart(data) {
    const ctx = document.getElementById('category-chart').getContext('2d');
    const labels = Object.keys(data);
    const values = Object.values(data);

    if (window.categoryChart) {
        window.categoryChart.destroy();
    }

    window.categoryChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Tasks by Category',
                data: values,
                backgroundColor: 'rgba(59, 130, 246, 0.7)',
                borderColor: 'rgba(59, 130, 246, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function createCompletionChart() {
    const ctx = document.getElementById('completion-chart').getContext('2d');
    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.filter(task => !task.completed).length;

    if (window.completionChart) {
        window.completionChart.destroy();
    }

    window.completionChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Completed', 'Pending'],
            datasets: [{
                data: [completed, pending],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.7)',
                    'rgba(239, 68, 68, 0.7)'
                ],
                borderColor: [
                    'rgba(16, 185, 129, 1)',
                    'rgba(239, 68, 68, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}
// Calendar variables
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Calendar functions
function renderCalendar() {
    const monthNames = ["January", "February", "March", "April", "May", "June",
                       "July", "August", "September", "October", "November", "December"];

    // Update month/year display
    document.getElementById('current-month').textContent =
        `${monthNames[currentMonth]} ${currentYear}`;

    // Get first day of month and total days in month
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Get tasks for this month
    const monthTasks = tasks.filter(task => {
        if (!task.dueDate) return false;
        const dueDate = new Date(task.dueDate);
        return dueDate.getMonth() === currentMonth && dueDate.getFullYear() === currentYear;
    });

    // Create calendar grid
    const calendarDays = document.getElementById('calendar-days');
    calendarDays.innerHTML = '';

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarDays.appendChild(emptyDay);
    }

    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';

        // Check if this is today
        const today = new Date();
        if (day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
            dayElement.classList.add('today');
        }

        // Add day number
        const dayNumber = document.createElement('div');
        dayNumber.className = 'calendar-day-number';
        dayNumber.textContent = day;
        dayElement.appendChild(dayNumber);

        // Add tasks for this day
        const dayTasks = monthTasks.filter(task => {
            const dueDate = new Date(task.dueDate);
            return dueDate.getDate() === day;
        });

        if (dayTasks.length > 0) {
            dayElement.classList.add('has-tasks');

            // Display up to 3 tasks
            dayTasks.slice(0, 3).forEach(task => {
                const taskElement = document.createElement('div');
                taskElement.className = `calendar-task ${task.priority}`;
                taskElement.textContent = task.title;
                taskElement.title = task.title + (task.description ? `\n${task.description}` : '');
                dayElement.appendChild(taskElement);
            });

            // Show "+ more" if there are more tasks
            if (dayTasks.length > 3) {
                const moreElement = document.createElement('div');
                moreElement.className = 'calendar-task';
                moreElement.textContent = `+${dayTasks.length - 3} more`;
                dayElement.appendChild(moreElement);
            }
        }

        calendarDays.appendChild(dayElement);
    }
}

// Calendar navigation
document.getElementById('prev-month')?.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});

document.getElementById('next-month')?.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});
// Notification functions
function checkTaskNotifications() {
    const now = new Date();
    const in24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const upcomingTasks = tasks.filter(task => {
        if (task.completed || !task.dueDate) return false;

        const dueDate = new Date(task.dueDate);
        return dueDate > now && dueDate <= in24Hours;
    });

    if (upcomingTasks.length > 0) {
        showNotification(`You have ${upcomingTasks.length} task(s) due soon!`);

        // For each upcoming task, schedule a notification 1 hour before due time
        upcomingTasks.forEach(task => {
            const dueDate = new Date(task.dueDate);
            const notifyTime = new Date(dueDate.getTime() - 60 * 60 * 1000); // 1 hour before

            if (notifyTime > now) {
                const timeout = notifyTime.getTime() - now.getTime();
                setTimeout(() => {
                    showNotification(`Task "${task.title}" is due in 1 hour!`);
                }, timeout);
            }
        });
    }
}

function showNotification(message) {
    // Check if browser supports notifications
    if (!("Notification" in window)) {
        console.log("This browser does not support desktop notification");
        return;
    }

    // Check if notification permissions are already granted
    if (Notification.permission === "granted") {
        new Notification("Task Reminder", { body: message });
    }
    // Otherwise, ask for permission
    else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                new Notification("Task Reminder", { body: message });
            }
        });
    }

    // Also show a toast notification
    showToast(message, 'info');
}


// Her yeni görev eklediğinde veya görevi güncellediğinde bildirimleri kontrol et
function addNewTask() {
    // ... existing code ...
    checkTaskNotifications();
}

function toggleTaskComplete(taskId) {
    // ... existing code ...
    checkTaskNotifications();
}


// Render tasks to the DOM
function renderTasks(filter = 'all') {
    taskList.innerHTML = '';

    let filteredTasks = tasks;
    if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (filter === 'pending') {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<p class="no-tasks">No tasks found. Add a new task to get started!</p>';
        return;
    }

    filteredTasks.forEach(task => {
        const taskCard = document.createElement('div');
        taskCard.className = `task-card ${task.completed ? 'task-completed' : ''}`;

        const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date';

        taskCard.innerHTML = `
            <div class="task-info">
                <h3 class="task-title">${task.title}</h3>
                <p class="task-description">${task.description}</p>
                <div class="task-meta">
                    <span>${dueDate}</span>
                    <span>•</span>
                    <span>${task.category}</span>
                    <span class="task-priority priority-${task.priority}">${task.priority}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="btn btn-complete" data-id="${task.id}">✓</button>
                <button class="btn btn-delete" data-id="${task.id}">✕</button>
            </div>
        `;

        taskList.appendChild(taskCard);
    });
}
// Theme functions
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Check saved theme or use system preference
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && prefersDark)) {
        document.body.classList.add('dark-mode');
    }

    // Set up theme toggle
    themeToggle?.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
}

// Setup event listeners
function setupEventListeners() {
    // Add task button
    addTaskBtn.addEventListener('click', () => {
        taskModal.style.display = 'flex';
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        taskModal.style.display = 'none';
    });

    // Form submission
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addNewTask();
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTasks(btn.dataset.filter);
        });
    });

    // Task actions (complete/delete)
    taskList.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-complete')) {
            const taskId = parseInt(e.target.dataset.id);
            toggleTaskComplete(taskId);
        }

        if (e.target.classList.contains('btn-delete')) {
            const taskId = parseInt(e.target.dataset.id);
            deleteTask(taskId);
        }
    });

    // Page navigation
    pageLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.dataset.page;
            showPage(pageId);

            // Update active link
            pageLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// Add new task
function addNewTask() {
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-description').value;
    const dueDate = document.getElementById('task-due').value;
    const priority = document.getElementById('task-priority').value;
    const category = document.getElementById('task-category').value;

    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1,
        title,
        description,
        dueDate,
        priority,
        category,
        completed: false
    };

    tasks.push(newTask);
    renderTasks();
    taskModal.style.display = 'none';
    taskForm.reset();
}

// Toggle task completion status
function toggleTaskComplete(taskId) {
    tasks = tasks.map(task => {
        if (task.id === taskId) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    renderTasks();
}

// Delete task
function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    renderTasks();
}

// Show specific page
function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove('active-page');
        if (page.id === `${pageId}-section`) {
            page.classList.add('active-page');
        }
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

 function showToast(message, type = 'success') {
     const toast = document.createElement('div');
     toast.className = `toast ${type}`;
     toast.textContent = message;
     document.body.appendChild(toast);

     setTimeout(() => {
         toast.remove();
     }, 3000);
 }
 function initTheme() {
     const themeToggle = document.getElementById('theme-toggle');
     const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

     if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && prefersDark)) {
         document.body.classList.add('dark-mode');
     }

     themeToggle.addEventListener('click', () => {
         document.body.classList.toggle('dark-mode');
         localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
     });
 }
// Setup event listeners
function setupEventListeners() {
    // Add task button
    addTaskBtn.addEventListener('click', () => {
        taskModal.style.display = 'flex';
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        taskModal.style.display = 'none';
    });

    // Form submission
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addNewTask();
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTasks(btn.dataset.filter);
        });
    });

    // Task actions (complete/delete)
    taskList.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-complete')) {
            const taskId = parseInt(e.target.dataset.id);
            toggleTaskComplete(taskId);
        }

        if (e.target.classList.contains('btn-delete')) {
            const taskId = parseInt(e.target.dataset.id);
            deleteTask(taskId);
        }
    });

    // Page navigation
    pageLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.dataset.page;
            showPage(pageId);

            // Update active link
            pageLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// Add new task
function addNewTask() {
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-description').value;
    const dueDate = document.getElementById('task-due').value;
    const priority = document.getElementById('task-priority').value;
    const category = document.getElementById('task-category').value;

    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1,
        title,
        description,
        dueDate,
        priority,
        category,
        completed: false
    };

    tasks.push(newTask);
    renderTasks();
    taskModal.style.display = 'none';
    taskForm.reset();
}

// Toggle task completion status
function toggleTaskComplete(taskId) {
    tasks = tasks.map(task => {
        if (task.id === taskId) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    renderTasks();
}

// Delete task
function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    renderTasks();
}

// Show specific page
function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove('active-page');
        if (page.id === `${pageId}-section`) {
            page.classList.add('active-page');
        }
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);