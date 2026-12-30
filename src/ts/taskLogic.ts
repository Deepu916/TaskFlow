export type Priority = "low"|"medium"|"high"
export type Status = "pending"|"in-progress"|"completed"
export type SortOrder = "ascending"|"descending"
export interface Task {
    id:number,
    title:string,
    description:string,
    dueDate:string,
    priority:Priority,
    status:Status
}

export interface TaskStatistics{
    total:number,
    pending:number,
    inProgress:number,
    completed:number,
}

export function filterTasks(tasks:Task[],status:Status |"all"):Task[]{
    if(status !== 'all'){
        return tasks.filter(task => task.status===status)
    }
    return tasks
}
export function searchTasks(tasks:Task[],searchValue:string):Task[]{
    return tasks.filter(task => task.title.toLowerCase().includes(searchValue.toLowerCase()))
}
export function sortTasks(tasks:Task[],sortType:SortOrder):Task[]{
    const sortedTasks = [...tasks].sort((a,b)=>{
        if(sortType === "descending"){
            return b.dueDate.localeCompare(a.dueDate)
        }
        return a.dueDate.localeCompare(b.dueDate)
    })
    return sortedTasks
}
export function getTaskStatistics(tasks:Task[]):TaskStatistics{
    const total =tasks.length
    const pendingTask = tasks.filter(task => task.status === "pending").length
    const inProgress = tasks.filter(task => task.status === "in-progress").length
    const completed = tasks.filter(task => task.status === "completed").length
    const statistics: TaskStatistics = {
    total: total,
    pending: pendingTask,
    inProgress: inProgress,
    completed: completed
}
return statistics

}
export function validateTask(task:Task):string{
    if(task.title.trim() === ""){
        return "Task title is required"
    }
    else if(task.description.trim() === ""){
        return "Task description is required"
    }
    else if(task.dueDate.trim() === ""){
        return "Task due date is required"
    }
    else if(!["low", "medium", "high"].includes(task.priority)){
        return "Please select a valid priority"
    }
    else if(!["pending", "in-progress", "completed"].includes(task.status)){
        return "Please select a valid status"
    }
    else{
        return "Task is valid"
    }
}