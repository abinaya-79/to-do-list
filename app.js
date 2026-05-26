let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskContainer = document.getElementById('taskContainer');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const filter = document.getElementById('filter');
const body = document.getElementById('body');
const themeToggle = document.getElementById('themeToggle');

let darkMode = false;

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {

  const taskInput = document.getElementById('taskInput');
  const dueDate = document.getElementById('dueDate');
  const priority = document.getElementById('priority');
  const category = document.getElementById('category');

  if (taskInput.value.trim() === '') {
    alert('Please enter a task!');
    return;
  }

  const task = {
    id: Date.now(),
    text: taskInput.value,
    completed: false,
    dueDate: dueDate.value,
    priority: priority.value,
      category: category.value || 'General'
  };

  tasks.push(task);

  saveTasks();
  renderTasks();

  taskInput.value = '';
  dueDate.value = '';
  category.value = '';
}

function renderTasks() {

  taskContainer.innerHTML = '';

  let filteredTasks = [...tasks];

  const searchText = searchInput.value.toLowerCase();

  filteredTasks = filteredTasks.filter(task =>
    task.text.toLowerCase().includes(searchText) ||
    task.category.toLowerCase().includes(searchText)
  );

  const filterValue = filter.value;

  if (filterValue === 'completed') {
    filteredTasks = filteredTasks.filter(task => task.completed);
  }

  if (filterValue === 'pending') {
      filteredTasks = filteredTasks.filter(task => !task.completed);
  }

  if (filterValue === 'high') {
    filteredTasks = filteredTasks.filter(task => task.priority === 'High');
  }

  if (filterValue === 'medium') {
    filteredTasks = filteredTasks.filter(task => task.priority === 'Medium');
  }

  if (filterValue === 'low') {
    filteredTasks = filteredTasks.filter(task => task.priority === 'Low');
  }

  if (filteredTasks.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
  }

  filteredTasks.forEach(task => {

    let priorityClass = '';

    if (task.priority === 'High') {
      priorityClass = 'red';
    }
    else if (task.priority === 'Medium') {
      priorityClass = 'yellow';
    }
    else {
      priorityClass = 'green';
         }

    const taskCard = document.createElement('div');

    taskCard.className = 'task-card';

    taskCard.innerHTML = `
      <div class="task-left">

        <input
          type="checkbox"
          ${task.completed ? 'checked' : ''}
          onchange="toggleTask(${task.id})"
        />

        <div>
          <h3 class="${task.completed ? 'completed' : ''}">
            ${task.text}
          </h3>

          <div class="task-tags">
            <span class="tag ${priorityClass}">${task.priority}</span>
            <span class="tag blue">📂 ${task.category}</span>

            ${task.dueDate ? `
              <span class="tag black">📅 ${task.dueDate}</span>
            ` : ''}
          </div>
        </div>
      </div>
       <div class="actions">
        <button class="edit-btn" onclick="editTask(${task.id})">
          ✏️ Edit
        </button>

        <button class="delete-btn" onclick="deleteTask(${task.id})">
          🗑 Delete
        </button>
      </div>
    `;

    taskContainer.appendChild(taskCard);
  });
}

function toggleTask(id) {

  tasks = tasks.map(task => {

    if (task.id === id) {
      task.completed = !task.completed;
    }

    return task;
  });

  saveTasks();
  renderTasks();
}
function deleteTask(id) {

  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  renderTasks();
}

function editTask(id) {

  const task = tasks.find(task => task.id === id);

  const updatedTask = prompt('Edit Task', task.text);

  if (updatedTask !== null && updatedTask.trim() !== '') {
    task.text = updatedTask;

    saveTasks();
    renderTasks();
  }
}

searchInput.addEventListener('input', renderTasks);
filter.addEventListener('change', renderTasks);

themeToggle.addEventListener('click', () => {

  darkMode = !darkMode;
if (darkMode) {
    body.classList.add('dark');
    themeToggle.innerHTML = '☀️ Light Mode';
  }
  else {
    body.classList.remove('dark');
    themeToggle.innerHTML = '🌙 Dark Mode';
  }
});