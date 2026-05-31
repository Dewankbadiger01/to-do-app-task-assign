let inp = document.querySelector("#task-input");
let btn=document.querySelector("#add-btn");
let list = document.querySelector("#task-list");

btn.addEventListener("click",function(detis){
detis.preventDefault();
let task=inp.value.trim();
if(task!=""){
    let li=document.createElement("li");
    li.textContent=task;
    list.appendChild(li);
    inp.value="";
}
})