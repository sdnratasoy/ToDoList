let todos = [];
let editId = null;

window.onload = function() {
    loadTodos();
    renderTodos();
};

document.getElementById('addBtn').onclick = function() {
    addTodo();
};

document.getElementById('todoInput').onkeypress = function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
};

document.getElementById('searchInput').oninput = function() {
    renderTodos();
};

function addTodo() {
    let input = document.getElementById('todoInput');
    let text = input.value.trim();

    if (text === '') {
        alert('Please enter a task!');
        return;
    }
    let todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(todo);
    input.value = '';
    saveTodos();
    renderTodos();
}

function deleteTodo(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        todos = todos.filter(function(todo) {
            return todo.id !== id;
        });

        saveTodos();
        renderTodos();
    }
}

function toggleComplete(id) {
    todos = todos.map(function(todo) {
        if (todo.id === id) {
            todo.completed = !todo.completed;
        }
        return todo;
    });

    saveTodos();
    renderTodos();
}

function startEdit(id) {
    editId = id;
    renderTodos();
}

function saveEdit(id) {
    let input = document.getElementById('edit-' + id);
    let newText = input.value.trim();

    if (newText === '') {
        alert('Task cannot be empty!');
        return;
    }

    todos = todos.map(function(todo) {
        if (todo.id === id) {
            todo.text = newText;
        }
        return todo;
    });

    editId = null;

    saveTodos();
    renderTodos();
}

function cancelEdit() {
    editId = null;
    renderTodos();
}

function renderTodos() {
    let searchText = document.getElementById('searchInput').value.toLowerCase();
    let list = document.getElementById('todoList');
    list.innerHTML = '';

    let filteredTodos = todos.filter(function(todo) {
        return todo.text.toLowerCase().includes(searchText);
    });

    filteredTodos.forEach(function(todo) {
        let li = document.createElement('li');
        li.className = 'todo-item';

        if (todo.completed) {
            li.className += ' completed';
        }
        if (editId === todo.id) {
            li.innerHTML = '<input type="text" class="edit-input" id="edit-' + todo.id + '" value="' + todo.text + '">' +
                          '<div class="todo-buttons">' +
                          '<button class="btn save-btn" onclick="saveEdit(' + todo.id + ')">Save</button>' +
                          '<button class="btn cancel-btn" onclick="cancelEdit()">Cancel</button>' +
                          '</div>';
        } else {
            li.innerHTML = '<span class="todo-text' + (todo.completed ? ' completed' : '') + '">' + todo.text + '</span>' +
                          '<div class="todo-buttons">' +
                          '<button class="btn complete-btn" onclick="toggleComplete(' + todo.id + ')">' + (todo.completed ? 'Undo' : 'Complete') + '</button>' +
                          '<button class="btn edit-btn" onclick="startEdit(' + todo.id + ')">Edit</button>' +
                          '<button class="btn delete-btn" onclick="deleteTodo(' + todo.id + ')">Delete</button>' +
                          '</div>';
        }

        list.appendChild(li);
    });
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
    let stored = localStorage.getItem('todos');
    if (stored) {
        todos = JSON.parse(stored);
    }
}
