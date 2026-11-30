

let addButton = document.querySelector("#addTask");
let taskInput = document.querySelector("#taskInput");
let taskList = document.querySelector("#tasksList");

let totalTasks = document.querySelector("#TotalTasks");
let completedTasks = document.querySelector("#TasksDone");
let pendingTasks = document.querySelector("#TasksPending");

let clearCompletedButton = document.querySelector("#clearCompleted");


addButton.addEventListener("click", function () {

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.textContent = task;

    taskText.addEventListener("click", function () {
        li.classList.toggle("completed");
        updateCounters();
    });

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        li.remove();
        updateCounters();
    });

    li.appendChild(taskText);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCounters();

});




function updateCounters() {

    let allTasks = taskList.querySelectorAll("li");

    let completedCount = taskList.querySelectorAll("li.completed").length;

    let totalCount = allTasks.length;

    let pendingCount = totalCount - completedCount;

    totalTasks.textContent = `Total Tasks: ${totalCount}`;

    completedTasks.textContent = `Done Tasks: ${completedCount}`;

    pendingTasks.textContent = `Pending Tasks: ${pendingCount}`;

}



clearCompletedButton.addEventListener("click", function () {

    let completedItems = taskList.querySelectorAll("li.completed");

    completedItems.forEach(function (item) {
        item.remove();
    });

    updateCounters();

});


updateCounters();
