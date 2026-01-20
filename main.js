const form = document.querySelector("form");
const ul = document.querySelector("ul");

const userTasks = JSON.parse(localStorage.getItem("tasksList")) || [];

const warnMessage = (msg) => {
    if (document.querySelector(".warn_msg")) {
        return;
    }

    const warnElm = document.createElement("p");
    warnElm.textContent = msg;
    warnElm.classList.add("warn_msg");

    const todoContainer = form.parentElement;
    todoContainer.before(warnElm);

    setTimeout(() => {
        warnElm.remove();
    }, 2500)
}

const createTaskElement = (task) => {
    const taskElement = document.createElement("li");
    const taskTextElm = document.createElement("span");
    taskTextElm.textContent = task;

    const btnsElm = document.createElement("div");
    btnsElm.classList.add("btns");

    const checkImg = document.createElement("img");
    checkImg.src = "./check.png";
    checkImg.alt = "Check";
    checkImg.classList.add("check");

    const deleteImg = document.createElement("img");
    deleteImg.src = "./delete.png";
    deleteImg.alt = "Delete";
    deleteImg.classList.add("delete");

    btnsElm.append(checkImg, deleteImg);
    
    taskElement.append(taskTextElm, btnsElm);
    ul.appendChild(taskElement);
}

const onLoad = () => {
    userTasks.forEach((val) => {
        createTaskElement(val);
    })
}

onLoad();

const onSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const { task } = Object.fromEntries(data.entries());

    if (userTasks.length === 10) {
        warnMessage("Task List is Full");
        form.reset();
        return;
    }

    if (task.trim() === "") {
        warnMessage("Do not put task empty.")
        form.reset();
        return;
    }

    const isDuplicate = userTasks.some((val) => val.toLowerCase() === task.toLowerCase());

    if (isDuplicate) {
        warnMessage("Task is Already Exist.")
        return;
    }

    createTaskElement(task);
    userTasks.push(task);

    localStorage.setItem("tasksList", JSON.stringify(userTasks));

    form.reset();
}

form.addEventListener("submit", onSubmit);

ul.addEventListener("click", (event) => {
    const element = event.target;
    
    if (element.classList.contains("check")) {
        const taskText = element.parentElement.previousElementSibling;
        taskText.classList.toggle("complete");        
        element.src = taskText.classList.contains("complete") ? "./undo.png" : "./check.png"        
        return;
    }

    if (element.classList.contains("delete")) {
        const li = element.parentElement.parentElement;
        const taskText = li.querySelector("span").textContent;

        li.remove();
        
        const taskIndex = userTasks.indexOf(taskText);
        userTasks.splice(taskIndex, 1);
        console.log(userTasks);
        
        localStorage.setItem("tasksList", JSON.stringify(userTasks));
        return;
    }
    
})