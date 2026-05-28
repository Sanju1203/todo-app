const taskInput =
  document.getElementById("task-input");

const addBtn =
  document.getElementById("add-btn");

const taskList =
  document.getElementById("task-list");

const filterButtons =
  document.querySelectorAll(".filter-btn");

let tasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks(){

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

function renderTasks(){

  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if(currentFilter === "completed"){

    filteredTasks =
      tasks.filter(task => task.completed);

  }

  if(currentFilter === "pending"){

    filteredTasks =
      tasks.filter(task => !task.completed);

  }

  filteredTasks.forEach((task, index) => {

    const taskDiv =
      document.createElement("div");

    taskDiv.classList.add("task");

    if(task.completed){
      taskDiv.classList.add("completed");
    }

    taskDiv.innerHTML = `
      <span>${task.text}</span>

      <div class="task-buttons">

        <button
          class="complete-btn"
          onclick="toggleTask(${index})">

          ✓

        </button>

        <button
          class="delete-btn"
          onclick="deleteTask(${index})">

          Delete

        </button>

      </div>
    `;

    taskList.appendChild(taskDiv);

  });

}

function addTask(){

  const taskText =
    taskInput.value.trim();

  if(taskText === "") return;

  tasks.push({
    text: taskText,
    completed: false
  });

  saveTasks();

  renderTasks();

  taskInput.value = "";

}

function toggleTask(index){

  tasks[index].completed =
    !tasks[index].completed;

  saveTasks();

  renderTasks();

}

function deleteTask(index){

  tasks.splice(index, 1);

  saveTasks();

  renderTasks();

}

addBtn.addEventListener("click", addTask);

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    currentFilter =
      button.dataset.filter;

    renderTasks();

  });

});

renderTasks();