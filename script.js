const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const filters = document.querySelectorAll('.filter');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Render todos based on filter
function renderTodos(filter = 'all') {
    todoList.innerHTML = '';
    let filteredTodos = todos;
    if (filter === 'active') filteredTodos = todos.filter(todo => !todo.completed);
    if (filter === 'completed') filteredTodos = todos.filter(todo => todo.completed);
    
    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text">${todo.text}</span>
            <button class="todo-delete">Delete</button>
        `;
        li.querySelector('.todo-checkbox').addEventListener('change', () => toggleComplete(index));
        li.querySelector('.todo-delete').addEventListener('click', () => deleteTodo(index));
        todoList.appendChild(li);
    });
    saveTodos();
}

// Add new todo
function addTodo() {
    const text = todoInput.value.trim();
    if (!text) return;
    todos.push({ text, completed: false });
    todoInput.value = '';
    renderTodos();
}

// Toggle complete
function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

// Delete todo
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Save to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Filter events
filters.forEach(filter => {
    filter.addEventListener('click', () => {
        filters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');
        renderTodos(filter.textContent.toLowerCase());
    });
});

// Add events
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// Initial render
renderTodos();
