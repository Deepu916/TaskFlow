let tasks =[]
const taskForm = document.getElementById("task-form")
taskForm.addEventListener("submit", function(event){
    event.preventDefault()
    const title = document.getElementById("task-title").value
    const description = document.getElementById("task-description").value
    const dueDate = document.getElementById("due-date").value
    const priority = document.getElementById("task-priority").value
    const status = document.getElementById("task-status").value

    const task = {
    id: Date.now(),
    title: title,
    description: description,
    dueDate: dueDate,
    priority: priority,
    status: status
};
tasks.push(task)
taskForm.reset()
displayTasks()
console.log("Form Submitted")
})

const taskList = document.getElementById("task-list")
function displayTasks(){
    taskList.innerHTML=""
    tasks.forEach((task)=>{
        taskList.innerHTML+=`
    <div>
    <h3>${task.title}</h3>
    <p>${task.description}</p>
    <p>Due Date: ${task.dueDate}</p>
    <p>Priority: ${task.priority}</P>
    <p>Status: ${task.status}</p>
    </div>
    `
        console.log(task)
    })
}