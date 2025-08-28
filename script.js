const input = document.querySelector("#input-box");
const listContainer = document.querySelector("#list-container");
const button = document.querySelector("button");

button.addEventListener("click", () => {
    if(input.value === ''){
        alert("You must add something...")
    } else{
        let task = document.createElement("li");
        task.innerHTML = input.value;
        listContainer.appendChild(task);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"
        task.appendChild(span);
    }
    input.value = "";
    saveData();
});

listContainer.addEventListener("click", (evt) => {
    if(evt.target.tagName === "LI"){
        evt.target.classList.toggle("checked");
        saveData();
    } else if(evt.target.tagName === "SPAN"){
        evt.target.parentElement.remove();
        saveData();
    }
});

const saveData = () => {
    localStorage.setItem("data", listContainer.innerHTML);
}

const showTask = () => {
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask(); 