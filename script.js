const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task}</span>
            <div class="actions">
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
        todoList.appendChild(li);
    });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

// Add Task
addBtn.addEventListener('click', () => {
    if (input.value.trim() !== "") {
        tasks.push(input.value);
        input.value = '';
        renderTasks();
    }
});

// Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

// Edit Task
function editTask(index) {
    const newValue = prompt("Edit your task:", tasks[index]);
    if (newValue !== null && newValue.trim() !== "") {
        tasks[index] = newValue.trim();
        renderTasks();
    }
}

// Initial Render
renderTasks();