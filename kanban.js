let taskId = 0;

// Save board
function saveBoard() {
    localStorage.setItem("kanbanData", document.querySelector(".board").innerHTML);
}

// Load board
function loadBoard() {
    let data = localStorage.getItem("kanbanData");
    if (data) {
        document.querySelector(".board").innerHTML = data;
        reattachEvents();
    }
}

// Reattach drag events after reload
function reattachEvents() {
    document.querySelectorAll(".task").forEach(task => {
        task.draggable = true;
        task.ondragstart = drag;
    });

    document.querySelectorAll(".column").forEach(column => {
        column.ondragover = e => e.preventDefault();
        column.ondrop = drop;
    });
}

// Add task
function addTask(columnId) {
    let input = document.getElementById(columnId + "-input");
    let value = input.value.trim();
    if (!value) return;

    let task = createTask(value);
    document.getElementById(columnId).appendChild(task);
    input.value = "";
    saveBoard();
}

// Create task
function createTask(text) {
    let task = document.createElement("div");
    task.className = "task";
    task.id = "task" + taskId++;
    task.draggable = true;
    task.ondragstart = drag;

    let span = document.createElement("span");
    span.textContent = text;

    let editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
        let newText = prompt("Edit Task:", span.textContent);
        if (newText) {
            span.textContent = newText;
            saveBoard();
        }
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "X";
    deleteBtn.onclick = () => {
        task.remove();
        saveBoard();
    };

    let upBtn = document.createElement("button");
    upBtn.className = "up-btn";
    upBtn.textContent = "↑";
    upBtn.onclick = () => {
        let prev = task.previousElementSibling;
        if (prev && !prev.classList.contains("add-task")) {
            task.parentNode.insertBefore(task, prev);
            saveBoard();
        }
    };

    let downBtn = document.createElement("button");
    downBtn.className = "down-btn";
    downBtn.textContent = "↓";
    downBtn.onclick = () => {
        let next = task.nextElementSibling;
        if (next) {
            task.parentNode.insertBefore(next, task);
            saveBoard();
        }
    };

    task.append(span, editBtn, deleteBtn, upBtn, downBtn);
    return task;
}

// Drag & Drop
function drag(e) {
    e.dataTransfer.setData("text", e.target.id);
}

function drop(e) {
    e.preventDefault();
    let id = e.dataTransfer.getData("text");
    let task = document.getElementById(id);
    e.currentTarget.appendChild(task);
    saveBoard();
}

// Init
document.querySelectorAll(".column").forEach(column => {
    column.ondragover = e => e.preventDefault();
    column.ondrop = drop;
});

loadBoard();
