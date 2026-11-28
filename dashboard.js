
// GET HTML ELEMENTS
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");

const listTitle = document.getElementById("listTitle");

const taskSection = document.getElementById("taskSection");
const settingsSection = document.getElementById("settingsSection");

const navItems = document.querySelectorAll(".nav-item");


// LOAD SAVED TASKS
let tasks = JSON.parse(
    localStorage.getItem("taskflowTasks") || "[]"
);

let currentView = "all";


// SAVE TASKS
function saveTasks() {
    localStorage.setItem(
        "taskflowTasks",
        JSON.stringify(tasks)
    );
}


// FORMAT DATE
function formatDate(date) {
    return new Date(date).toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );
}


// ADD TASK
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        title: taskText,
        completed: false,
        date: new Date().toISOString()
    };

    tasks.unshift(newTask);

    saveTasks();

    taskInput.value = "";

    renderTasks();

    taskInput.focus();

});


// DISPLAY TASKS
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentView === "today") {

        filteredTasks = tasks.filter(task => {
            return new Date(task.date).toDateString() ===
                   new Date().toDateString();
        });

    }

    else if (currentView === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    }

    else if (currentView === "all") {

        filteredTasks = tasks;

    }


    // UPDATE HEADING
    if (currentView === "all") {
        listTitle.textContent = "Your Tasks";
    }

    else if (currentView === "today") {
        listTitle.textContent = "Today's Tasks";
    }

    else if (currentView === "completed") {
        listTitle.textContent = "Completed Tasks";
    }


    // UPDATE COUNT
    taskCount.textContent =
        filteredTasks.length +
        (filteredTasks.length === 1 ? " task" : " tasks");


    // EMPTY STATE
    if (filteredTasks.length === 0) {

        emptyMessage.style.display = "block";

        if (currentView === "completed") {
            emptyMessage.textContent =
                "No completed tasks yet.";
        }

        else if (currentView === "today") {
            emptyMessage.textContent =
                "No tasks for today. Enjoy your free time!";
        }

        else {
            emptyMessage.textContent =
                "No tasks yet. Add your first task!";
        }

    }

    else {
        emptyMessage.style.display = "none";
    }


    // CREATE TASK CARDS
    filteredTasks.forEach(task => {

        const card = document.createElement("div");

        card.className = "task-card";

        if (task.completed) {
            card.classList.add("completed");
        }


        // CHECKBOX
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();

            renderTasks();

        });


        // TASK TITLE
        const title = document.createElement("span");

        title.className = "task-title";
        title.textContent = task.title;


        // TASK DATE
        const date = document.createElement("span");

        date.className = "task-date";
        date.textContent = formatDate(task.date);


        // DELETE BUTTON
        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.textContent = "▤";
        deleteButton.title = "Delete task";
        deleteButton.setAttribute("aria-label", "Delete " + task.title);

        deleteButton.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this task?"
            );

            if (confirmDelete) {

                tasks = tasks.filter(
                    item => item.id !== task.id
                );

                saveTasks();

                renderTasks();

            }

        });


        // ADD ELEMENTS
        card.appendChild(checkbox);
        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(deleteButton);

        taskList.appendChild(card);

    });

}


// NAVIGATION
navItems.forEach(button => {

    button.addEventListener("click", function() {

        navItems.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        currentView = button.dataset.view;

        if (currentView === "settings") {

            taskSection.style.display = "none";

            settingsSection.style.display = "block";

        }

        else {

            settingsSection.style.display = "none";

            taskSection.style.display = "block";

            renderTasks();

        }

    });

});


// CLEAR COMPLETED TASKS
document.getElementById("clearCompleted")
    .addEventListener("click", function() {

        const confirmClear = confirm(
            "Delete all completed tasks?"
        );

        if (confirmClear) {

            tasks = tasks.filter(task => !task.completed);

            saveTasks();

            renderTasks();

            alert("Completed tasks cleared!");

        }

    });


// LOGOUT
function logout() {

    const confirmLogout = confirm(
        "Are you sure you want to return to the welcome page?"
    );

    if (confirmLogout) {
        window.location.href = "index.html";
    }

}


// INITIAL DISPLAY
renderTasks();
