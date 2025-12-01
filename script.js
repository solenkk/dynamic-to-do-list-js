document.addEventListener("DOMContentLoaded", function () {
  // Select DOM Elements
  const addButton = document.getElementById("add-task-btn");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");

  // Initialize tasks array
  let tasks = [];

  // Function to load tasks from Local Storage
  function loadTasks() {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      tasks = JSON.parse(storedTasks);
      // Clear existing tasks in the DOM
      taskList.innerHTML = "";
      // Create task elements for each stored task
      tasks.forEach((taskText, index) => {
        createTaskElement(taskText, index);
      });
    }
  }

  // Function to create a task element (without saving to Local Storage)
  function createTaskElement(taskText, index) {
    // Create new list item
    const listItem = document.createElement("li");
    listItem.textContent = taskText;
    listItem.setAttribute("data-index", index);

    // Create remove button
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "remove-btn";

    // Assign onclick event to remove button
    removeButton.onclick = function () {
      removeTask(index);
    };

    // Append elements
    listItem.appendChild(removeButton);
    taskList.appendChild(listItem);
  }

  // Function to add a new task
  function addTask() {
    // Retrieve and trim the input value
    const taskText = taskInput.value.trim();

    // Check if the input is empty
    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    // Add task to tasks array
    tasks.push(taskText);

    // Save tasks to Local Storage
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Create and append task element
    createTaskElement(taskText, tasks.length - 1);

    // Clear the input field
    taskInput.value = "";
  }

  // Function to remove a task
  function removeTask(index) {
    // Remove task from array
    tasks.splice(index, 1);

    // Update data-index attributes for remaining tasks
    updateTaskIndices();

    // Save updated tasks to Local Storage
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Reload tasks to update the DOM
    loadTasks();
  }

  // Function to update task indices after removal
  function updateTaskIndices() {
    // Update the tasks array indices in the DOM
    const taskItems = taskList.querySelectorAll("li");
    taskItems.forEach((item, newIndex) => {
      item.setAttribute("data-index", newIndex);
      // Update the remove button's onclick function
      const removeBtn = item.querySelector(".remove-btn");
      removeBtn.onclick = function () {
        removeTask(newIndex);
      };
    });
  }

  // Alternative implementation of addTask function (as per example snippet)
  // This version accepts parameters for loading from storage
  function addTaskToDOM(taskText, saveToStorage = true) {
    // Create new list item
    const listItem = document.createElement("li");
    listItem.textContent = taskText;

    // Create remove button
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "remove-btn";

    // Assign onclick event to remove button
    removeButton.onclick = function () {
      // Remove from DOM
      taskList.removeChild(listItem);
      // Remove from tasks array
      const taskIndex = tasks.indexOf(taskText);
      if (taskIndex > -1) {
        tasks.splice(taskIndex, 1);
        // Save to Local Storage
        localStorage.setItem("tasks", JSON.stringify(tasks));
      }
    };

    // Append elements
    listItem.appendChild(removeButton);
    taskList.appendChild(listItem);

    // Only save to Local Storage if specified
    if (saveToStorage) {
      tasks.push(taskText);
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }

  // Main add function (wrapper for cleaner interface)
  function handleAddTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    addTaskToDOM(taskText, true);
    taskInput.value = "";
  }

  // Load tasks when page loads
  loadTasks();

  // Attach Event Listeners
  addButton.addEventListener("click", handleAddTask);

  taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      handleAddTask();
    }
  });
});
