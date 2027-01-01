import {
    filterTasks,
    searchTasks,
    sortTasks,
    getTaskStatistics,
    validateTask
} from "./taskLogic.js"
let tasks =JSON.parse(localStorage.getItem("tasks"))||[]
const pendingCount = document.getElementById("pending-count")
const progressCount = document.getElementById("progress-count")
const completedCount = document.getElementById("completed-count")
const totalCount = document.getElementById("total-count")
const taskForm = document.getElementById("task-form")
const submitButton = document.getElementById("submit-btn")
let editTaskId = null

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks))
}
function updateStatistics(){
    const statistics = getTaskStatistics(tasks)

    pendingCount.textContent = statistics.pending
    progressCount.textContent = statistics.inProgress
    completedCount.textContent = statistics.completed
    totalCount.textContent = statistics.total
}
taskForm.addEventListener("submit", function(event){
    event.preventDefault()
    const title = document.getElementById("task-title").value
    const description = document.getElementById("task-description").value
    const dueDate = document.getElementById("due-date").value
    const priority = document.getElementById("task-priority").value
    const status = document.getElementById("task-status").value
    const task = {
            id:editTaskId !== null?editTaskId:Date.now(),
            title,
            description,
            dueDate,
            priority,
            status
    }
    const validationMessage = validateTask(task)
    if(validationMessage !== "Task is valid"){
        alert(validationMessage)
        return
    }
    if (editTaskId !== null) {
    const updateTask = tasks.findIndex(task => task.id === editTaskId)

    if (updateTask !== -1) {
        tasks[updateTask] = task
        saveTasks()
    } else {
        console.error("Task not found, unable to update")
        return
    }

    editTaskId = null
} else {
    tasks.push(task)
    saveTasks()
}

taskForm.reset()
submitButton.textContent = "Add Task"
displayTasks()
updateStatistics()
})

const taskList = document.getElementById("task-list")
const searchInput = document.getElementById("task-search")
const statusFilter = document.getElementById("status-filter")
const priorityFilter = document.getElementById("priority-filter")
const dueDateSort = document.getElementById("due-date-sort")

function displayTasks(){
    taskList.innerHTML=""
    const searchValue = searchInput.value
    const selectedStatus = statusFilter.value
    const selectedPriority = priorityFilter.value
    let filteredTasks = filterTasks(tasks,selectedStatus)
    filteredTasks = searchTasks(filteredTasks,searchValue)
    if(selectedPriority !== "all-priorities"){
        filteredTasks = filteredTasks.filter(task => task.priority === selectedPriority)
    }
    const sortedTasks = sortTasks(filteredTasks,dueDateSort.value)
    if(filteredTasks.length===0){
        if (tasks.length === 0) {
        taskList.innerHTML = `<p class="text-sm text-slate-600 mb-4 dark:text-slate-300 break-words">No tasks available. Add your first task!</p>`
    } else {
        taskList.innerHTML = `<p class="text-sm text-slate-600 mb-4 dark:text-slate-300 break-words">No matching tasks found.</p>`
    }
    }else{
        sortedTasks.forEach((task)=>{
            const priorityStyles = {
    high: "bg-red-100 text-red-700",
    medium: "bg-amber-100 text-amber-700",
    low: "bg-green-100 text-green-700"
}

const priorityClass = priorityStyles[task.priority]
        taskList.innerHTML += `
    <div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300">
        <div class="flex justify-between items-start gap-3 mb-3">
            <h3 class="text-lg dark:text-slate-300 font-semibold text-slate-800 break-words">
                ${task.title}
            </h3>
            <span class="text-xs font-semibold px-3 py-1 rounded-full ${priorityClass} capitalize shrink-0">
                ${task.priority}
            </span>
        </div>
        <p class="text-sm dark:text-slate-300 text-slate-600 mb-4 break-words">
            ${task.description}
        </p>
        <div class="space-y-2 text-sm mb-5">
            <p class="text-slate-500 dark:text-slate-300">
                <span class="font-medium text-slate-700 dark:text-slate-300">Due date:</span>
                ${task.dueDate}
            </p>
            <p class="text-slate-500 dark:text-slate-300">
                <span class="font-medium text-slate-700 dark:text-slate-300">Status:</span>
                <span class="capitalize">${task.status.replace("-", " ")}</span>
            </p>
        </div>
        <div class="flex gap-3 border-t border-slate-100 dark:border-slate-700 pt-4">
            <button  class="edit-btn flex-1 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900 font-medium py-2 rounded-lg transition-colors duration-300"
                data-id="${task.id}">
                Edit
            </button>
            <button class="delete-btn flex-1 bg-red-50 dark:bg-red-900/40 text-red-600 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900 font-medium py-2 rounded-lg transition-colors duration-300"
                data-id="${task.id}">
                Delete
            </button>
        </div>
    </div>
`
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
            updateStatistics()

            }
            
        })
    })
    const editButtons = document.querySelectorAll(".edit-btn")
    editButtons.forEach((button)=>{
        button.addEventListener("click",()=>{
            const editId = Number(button.dataset.id)
            const selectedTask = tasks.find(task => task.id === editId)
            if (!selectedTask) {
            console.error("Task not found")
            return
            }
            editTaskId = selectedTask.id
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
updateStatistics()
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
const themeToggle = document.getElementById("theme-toggle")
const themeIcon = document.getElementById("theme-icon")
const themeText = document.getElementById("theme-text")

const savedTheme = localStorage.getItem("theme")
if (savedTheme === "dark") {
    document.documentElement.classList.add("dark")
}else {
    document.documentElement.classList.remove("dark")
}

function updateThemeButton(){
    if (document.documentElement.classList.contains("dark")) {
        themeIcon.textContent = "☀️"
        themeText.textContent = "Light Mode"
    } else {
        themeIcon.textContent = "🌙"
        themeText.textContent = "Dark Mode"
    }
}
updateThemeButton()
themeToggle.addEventListener("click", () => {

    document.documentElement.classList.toggle("dark")
    const currentTheme = document.documentElement.classList.contains("dark") ? "dark" : "light"
    localStorage.setItem("theme", currentTheme)
    updateThemeButton()

})