const taskInput=document.getElementById('input');
const addBtn= document.getElementById('add');
const taskList= document.getElementById('task');
// lets add eventlisteners

addBtn.addEventListener('click',() => {
    if(taskInput.value !== ""){
       const taskText=taskInput.value;
       const listItems=document.createElement("li");
       listItems.innerHTML=`
                             ${taskText}
                           <button class="btn2"><i class="fa-solid fa-trash"></i></i></button>`;
                          
        taskList.appendChild(listItems); 
        taskInput.value="";
                            }
    
    

})

taskList.addEventListener('click',(event) =>{
    if(event.target.classList.contains("btn2")){
        const listItems = event.target.parentElement;
        taskList.removeChild(listItems)
    }
})