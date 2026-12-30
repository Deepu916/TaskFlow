export function filterTasks(tasks, status) {
    if (status !== 'all') {
        return tasks.filter(task => task.status === status);
    }
    return tasks;
}
export function searchTasks(tasks, searchValue) {
    return tasks.filter(task => task.title.toLowerCase().includes(searchValue.toLowerCase()));
}
export function sortTasks(tasks, sortType) {
    const sortedTasks = [...tasks].sort((a, b) => {
        if (sortType === "descending") {
            return b.dueDate.localeCompare(a.dueDate);
        }
        return a.dueDate.localeCompare(b.dueDate);
    });
    return sortedTasks;
}
export function getTaskStatistics(tasks) {
    const total = tasks.length;
    const pendingTask = tasks.filter(task => task.status === "pending").length;
    const inProgress = tasks.filter(task => task.status === "in-progress").length;
    const completed = tasks.filter(task => task.status === "completed").length;
    const statistics = {
        total: total,
        pending: pendingTask,
        inProgress: inProgress,
        completed: completed
    };
    return statistics;
}
export function validateTask(task) {
    if (task.title.trim() === "") {
        return "Task title is required";
    }
    else if (task.description.trim() === "") {
        return "Task description is required";
    }
    else if (task.dueDate.trim() === "") {
        return "Task due date is required";
    }
    else if (!["low", "medium", "high"].includes(task.priority)) {
        return "Please select a valid priority";
    }
    else if (!["pending", "in-progress", "completed"].includes(task.status)) {
        return "Please select a valid status";
    }
    else {
        return "Task is valid";
    }
}
