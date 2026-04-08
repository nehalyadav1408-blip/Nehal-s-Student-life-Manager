function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
li.innerText = task;

// delete button
let delBtn = document.createElement("button");
delBtn.innerText = "❌";

delBtn.onclick = function() {
    li.remove();
    saveData();
};

li.appendChild(delBtn);

    li.onclick = function() {
        li.style.textDecoration = "line-through";
    };

    document.getElementById("taskList").appendChild(li);

    saveData();
    input.value = "";
}

function saveData() {
    let list = document.getElementById("taskList").innerHTML;
    localStorage.setItem("tasks", list);
}

function showData() {
    document.getElementById("taskList").innerHTML =
        localStorage.getItem("tasks");
}

showData();