// Load tasks from localStorage
window.onload = function () {
  loadTasks();
};

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let taskList = document.getElementById("taskList");
  let li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleComplete(this)">${taskText}</span>
    <button onclick="deleteTask(this)">❌</button>
  `;

  taskList.appendChild(li);
  saveTasks();
  taskInput.value = "";
}

function toggleComplete(task) {
  task.parentElement.classList.toggle("completed");
  saveTasks();
}

function deleteTask(button) {
  button.parentElement.remove();
  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
}

function loadTasks() {
  let data = localStorage.getItem("tasks");
  if (data) {
    document.getElementById("taskList").innerHTML = data;
  }
}