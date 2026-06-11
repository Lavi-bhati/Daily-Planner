let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskTime = document.getElementById("taskTime");
    let taskNote = document.getElementById("taskNote");

    if(taskInput.value.trim() === ""){
        alert("Enter a task");
        return;
    }

    let task = {
        text: taskInput.value,
        time: taskTime.value,
        note: taskNote.value,
        completed:false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value="";
    taskTime.value="";
    taskNote.value="";

    renderTasks();
}

function renderTasks(){

    let taskList = document.getElementById("taskList");

    taskList.innerHTML="";

    tasks.sort((a,b)=>a.time.localeCompare(b.time));

    let completedCount = 0;

    tasks.forEach((task,index)=>{

        if(task.completed) completedCount++;

        let li=document.createElement("li");

        li.innerHTML=`
            <div class="task-header">
                <div>
                    <input type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${index})">

                    <strong class="${task.completed ? "completed":""}">
                        ${task.time} - ${task.text}
                    </strong>
                </div>
            </div>

            <div class="note">
                📝 ${task.note}
            </div>

            <div class="actions">
                <button class="edit"
                onclick="editTask(${index})">
                Edit
                </button>

                <button class="delete"
                onclick="deleteTask(${index})">
                Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    document.getElementById("completed").innerText=completedCount;
    document.getElementById("total").innerText=tasks.length;
}

function toggleTask(index){
    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function deleteTask(index){
    tasks.splice(index,1);

    saveTasks();
    renderTasks();
}

function editTask(index){

    let newTask =
    prompt("Edit Task",tasks[index].text);

    if(newTask!==null){
        tasks[index].text=newTask;

        saveTasks();
        renderTasks();
    }
}

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}