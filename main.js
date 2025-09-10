
const inputTask = document.querySelector(".input-task");
const addBtn = document.querySelector(".add-btn");
const ul = document.querySelector(".task-list");
const clear = document.querySelector(".clear-btn");
const container = document.querySelector('.container');
document.addEventListener("DOMContentLoaded",()=>{
    loadData();
})
ul.addEventListener("click",function(e){
    if(e.target.tagName === 'I'){
        e.target.parentElement.remove();
        storeData();
    }
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle("completed");
        storeData();
    }
})
function addTask(e){
    e.preventDefault();
    if(!inputTask.value.trim()){
        alert("ehh stupid you didn't input anything");
        return;
    }
    const li = document.createElement("li");
    const i = document.createElement("i");
    i.classList.add("fa-regular","fa-circle-xmark");
    li.textContent = inputTask.value;
    li.appendChild(i);
    ul.appendChild(li);
    inputTask.value ='';
    storeData();
}

addBtn.addEventListener("click",addTask)
clear.addEventListener("click",() => {
    ul.innerHTML = '';
    storeData();
})
function storeData(){
    localStorage.setItem("data",ul.innerHTML);
}
function loadData(){
    ul.innerHTML = localStorage.getItem("data");
}