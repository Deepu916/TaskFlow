let tasks =[]
const taskForm = document.getElementById("task-form")
taskForm.addEventListener("submit", function(event){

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
console.log(tasks);
    event.preventDefault()
    console.log("Form Submitted")

})