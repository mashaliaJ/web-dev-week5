// ----------------- Part 1: Variables & Conditionals -----------------
let tasks = [];
let maxTasks = 10;

if (tasks.length === 0) {
  console.log("No tasks yet. Start adding some!");
}

// ----------------- Part 2: Functions -----------------
function addTask(task) {
  if (tasks.length < maxTasks) {
    tasks.push(task);
    updateTaskList();
  } else {
    alert("You can only have up to " + maxTasks + " tasks!");
  }
}

function clearTasks() {
  tasks = [];
  updateTaskList();
}

// ----------------- Part 3: Loops -----------------
// Example 1: Using for loop to display tasks
function updateTaskList() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");
    li.textContent = tasks[i];

    // toggle done on click
    li.addEventListener("click", () => {
      li.classList.toggle("done");
    });

    taskList.appendChild(li);
  }

  // DOM interaction - update status
  document.getElementById("statusMsg").textContent =
    "You have " + tasks.length + " task(s).";
}

// Example 2: While loop for demo
let counter = 1;
while (counter <= 3) {
  console.log("This is while loop demo #" + counter);
  counter++;
}

// ----------------- Part 4: DOM Interactions -----------------
document.getElementById("addBtn").addEventListener("click", () => {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task !== "") {
    addTask(task);  // function call
    input.value = "";
  } else {
    // conditional check
    document.getElementById("statusMsg").textContent = "Please enter a task!";
  }
});

document.getElementById("clearBtn").addEventListener("click", clearTasks);
