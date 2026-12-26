const form=document.getElementById("taskForm");
const input=document.getElementById("taskInput");
const taskList=document.getElementById("taskList");
const totalTasks=document.getElementById("totalTasks");
const progressText=document.getElementById("progressText");
const progressFill=document.getElementById("progressFill");

let tasks=JSON.parse(localStorage.getItem("taskflowTasks"))||[];

function saveTasks(){
 localStorage.setItem("taskflowTasks",JSON.stringify(tasks));
}

function renderTasks(){
 taskList.innerHTML="";

 if(tasks.length===0){
  taskList.innerHTML='<p class="empty">No tasks yet. Add your first task!</p>';
 }

 tasks.forEach(task=>{
  const row=document.createElement("div");
  row.className="task"+(task.completed?" completed":"");

  const check=document.createElement("input");
  check.type="checkbox";
  check.className="check";
  check.checked=task.completed;
  check.addEventListener("change",()=>{
   task.completed=check.checked;
   saveTasks();
   renderTasks();
  });

  const text=document.createElement("span");
  text.className="task-text";
  text.textContent=task.text;

  const actions=document.createElement("div");
  actions.className="actions";

  const edit=document.createElement("button");
  edit.className="edit";
  edit.textContent="Edit";
  edit.addEventListener("click",()=>{
   const updated=prompt("Edit your task:",task.text);
   if(updated!==null && updated.trim()){
    task.text=updated.trim();
    saveTasks();
    renderTasks();
   }
  });

  const del=document.createElement("button");
  del.className="delete";
  del.textContent="Delete";
  del.addEventListener("click",()=>{
   tasks=tasks.filter(item=>item.id!==task.id);
   saveTasks();
   renderTasks();
  });

  actions.append(edit,del);
  row.append(check,text,actions);
  taskList.appendChild(row);
 });

 const completed=tasks.filter(task=>task.completed).length;
 const total=tasks.length;
 totalTasks.textContent=`Total Tasks: ${total}`;
 progressText.textContent=`${completed} of ${total} completed`;
 progressFill.style.width=total?(completed/total*100)+"%":"0%";
}

form.addEventListener("submit",event=>{
 event.preventDefault();
 const value=input.value.trim();
 if(!value)return;

 tasks.push({
  id:Date.now(),
  text:value,
  completed:false
 });

 input.value="";
 saveTasks();
 renderTasks();
});

document.getElementById("clearAll").addEventListener("click",()=>{
 if(tasks.length===0)return;
 if(confirm("Are you sure you want to clear all tasks?")){
  tasks=[];
  saveTasks();
  renderTasks();
 }
});

renderTasks();