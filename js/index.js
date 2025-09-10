/*
-------------------------------------Project Plan-------------------------------------
* Project Name: To Do List Application
* Project Description: A simple web application to manage a to-do list with features to add,
 edit, delete, and mark tasks as completed.
* Project Goal: The goal of this project is to create a web application that allows users to manage
 a to-do list. The application should have features to add, edit, delete, and mark tasks as completed.
* Project Inputs:
    - User inputs for task details (task name, due date)
    - User actions (add, edit, delete, mark as completed)
* Project Outputs:
    - Updated to-do list displayed on the web page
    - Task filtering options (all, completed, pending)

* Project Tasks:
    1. Set up the project structure (HTML, CSS, JS files) /-------DONE--------/
    2. Implement the user interface (UI) for the to-do list /-------DONE--------/
    3. Develop the functionality to add tasks /-------DONE--------/
    4. Implement task editing capabilities
    5. Add the ability to delete tasks /-------DONE--------/
    6. Implement task completion functionality /-------DONE--------/
    7. Add task filtering options
    8. Test the application for bugs and issues
    9. Deploy the application to GitHub Pages
*/
// variables
const form = document.querySelector("#task__form");
const taskInput = document.querySelector("#task");
const taskDateInput = document.querySelector("#due__date");
const taskSubmitBtn = document.querySelector("#add__task");
const taskList = document.querySelector("#task__list");
let tasks = [];
let completedTasks = [];
let pendingTasks = [];
//console.log(form, taskInput, taskDateInput, taskSubmitBtn, taskList);



// setTimeout(
//     function(){
// console.log(taskInput.value);
//     }, 10000
// )

taskSubmitBtn.addEventListener(
    "click",
    function(event){
        event.preventDefault();
        // taskList.innerHTML = "";
        console.log(taskInput.value);
        console.log(taskDateInput.value);
        // prevent empty form submission
        if (taskInput.value === "" || taskDateInput.value === "") {
            taskInput.style.border = "2px solid red";
            taskDateInput.style.border = "2px solid red";
            taskInput.setAttribute("placeholder", "Please enter a task");
        } else {
        tasks.push(new Task(taskInput.value, taskDateInput.value, "Pending"));
        console.log(tasks);
        // create task item
        renderTasks();
        form.reset();
        }
    }


)

// delete task
taskList.addEventListener(
    "click",
    function(event){
        console.log(event.target);
        if(event.target.classList.contains("delete__btn")){
            const taskItem = event.target.parentElement;
            console.log(taskItem);
            
            taskList.removeChild(taskItem);
        }      
        // mark task as complete
        if(event.target.classList.contains("complete__btn")){
            const taskItem = event.target.parentElement;
            taskItem.classList.toggle("completed");
            completedTasks.push({taskStatus: "Completed"});
            console.log(completedTasks);
        }     
    }    
)

// const grandSon = document.querySelector("#grand__son");
// grandSon.addEventListener(
//     "click",
//     function(event){
//         console.log(event.target);
//     }
// )

// const son = document.querySelector("#son");
// son.addEventListener(
//     "click",    
//     function(event){
//         console.log(event.target);  
//     }    
// )

// const parent = document.querySelector("#dad");
// parent.addEventListener(
//     "click",
//     function(event){
//         console.log(event.target);
//     }
// )

// task filtering (all, completed, pending)
console.log(tasks);

// create a constructor function for tasks
function Task(taskName, taskDate, taskStatus){
    this.taskName = taskName;
    this.taskDate = taskDate;
    this.taskStatus = taskStatus;
}

// create a function to render tasks
function renderTasks(){
    taskList.innerHTML = "";
    for(let task of tasks){
        const taskItem = document.createElement("li");
        taskItem.innerHTML= `
        <span class="task__name">${task.taskName}</span>
        <span class="task__date">${task.taskDate}</span>
        <button class="delete__btn">X</button>
        <button class="edit__btn">Edit</button>
        <button class="complete__btn">Complete</button>
        `;
        taskList.appendChild(taskItem);
    }
}
