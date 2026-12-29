let tasks =JSON.parse(localStorage.getItem("tasks"))||[]
const taskForm = document.getElementById("task-form")
const submitButton = document.getElementById("submit-btn")
let editTaskId = null

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks))
}

taskForm.addEventListener("submit", function(event){
    event.preventDefault()
    const title = document.getElementById("task-title").value
    const description = document.getElementById("task-description").value
    const dueDate = document.getElementById("due-date").value
    const priority = document.getElementById("task-priority").value
    const status = document.getElementById("task-status").value

    if(editTaskId!==null){
        const updateTask = tasks.findIndex(task => task.id === editTaskId)
        if(updateTask !== -1){
            tasks[updateTask].title = title
            tasks[updateTask].description = description
            tasks[updateTask].dueDate = dueDate
            tasks[updateTask].priority = priority
            tasks[updateTask].status = status
            editTaskId = null
            saveTasks()
        }else{
            console.error("Task not found unable to update")
            editTaskId = null
        }
        
    }else{
        const task = {
            id: Date.now(),
            title: title,
            description: description,
            dueDate: dueDate,
            priority: priority,
            status: status
        };
        tasks.push(task)
        saveTasks()
    }

taskForm.reset()
submitButton.textContent = "Add Task"
displayTasks()
console.log("Form Submitted")
})

const taskList = document.getElementById("task-list")
const searchInput = document.getElementById("task-search")
const statusFilter = document.getElementById("status-filter")
const priorityFilter = document.getElementById("priority-filter")
const dueDateSort = document.getElementById("due-date-sort")

function displayTasks(){
    taskList.innerHTML=""
    const searchValue = searchInput.value.toLowerCase()
    const selectedStatus = statusFilter.value
    const selectedPriority = priorityFilter.value
    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchValue) &&
        (selectedStatus === "all" || task.status === selectedStatus) &&
        (selectedPriority==='all-priorities' || task.priority === selectedPriority))
    const sortedTasks = [...filteredTasks].sort((a,b)=>{
        if(dueDateSort.value === "descending"){
            return b.dueDate.localeCompare(a.dueDate)
        }
        return a.dueDate.localeCompare(b.dueDate)
    })
    if(filteredTasks.length===0){
        if (tasks.length === 0) {
        taskList.innerHTML = `<p>No tasks available. Add your first task!</p>`
    } else {
        taskList.innerHTML = `<p>No matching tasks found.</p>`
    }
    }else{
        sortedTasks.forEach((task)=>{
        taskList.innerHTML+=`
    <div>
    <h3>${task.title}</h3>
    <p>${task.description}</p>
    <p>Due Date: ${task.dueDate}</p>
    <p>Priority: ${task.priority}</p>
    <p>Status: ${task.status}</p>
    <button class="delete-btn" data-id="${task.id}">Delete</button>
    <button class="edit-btn" data-id="${task.id}">Edit</button>
    </div>
    `
    console.log(task)
    })
    }
    
    const deleteButtons = document.querySelectorAll(".delete-btn")
    deleteButtons.forEach((button)=>{
        button.addEventListener("click",()=>{
            if(confirm("Are you sure You want to delete this task?")){
                const deleteId = Number(button.dataset.id)
            tasks = tasks.filter(task => task.id !==deleteId)
            saveTasks()
            displayTasks()

            }
            
        })
    })
    const editButtons = document.querySelectorAll(".edit-btn")
    editButtons.forEach((button)=>{
        button.addEventListener("click",()=>{
            const editId = Number(button.dataset.id)
            const selectedTask = tasks.find(task => task.id === editId)
            editTaskId = selectedTask.id
            console.log(selectedTask)
            document.getElementById("task-title").value = selectedTask.title
            document.getElementById("task-description").value = selectedTask.description
            document.getElementById("due-date").value = selectedTask.dueDate
            document.getElementById("task-priority").value = selectedTask.priority
            document.getElementById("task-status").value = selectedTask.status
            submitButton.textContent = "Update Task"
        })
    })
}
displayTasks()
searchInput.addEventListener("input",function(){
    displayTasks()
})
statusFilter.addEventListener("change",function(){
    displayTasks()
})
priorityFilter.addEventListener("change",function(){
    displayTasks()
})
dueDateSort.addEventListener("change",function(){
    displayTasks()
})