const inputBox =document.getElementById('input-box')
const listContainer =document.getElementById('list-container')
function addTask(){
    const Task =inputBox.value.trim()
    if(!Task){
        alert("Debes escribir algo")
        return
    }
    const li= document.createElement('li')
    li.textContent =Task
    listContainer.appendChild(li)
    inputBox.value=''
    let span =document.createElement('span')
    span.textContent='\u00d7'
    li.appendChild(span)
    span.classList.add('delete-btn')
    showMessage()
    saveData()
}
    listContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
    e.target.classList.toggle('checked');
    } else if (e.target.classList.contains('delete-btn')) {
    e.target.parentElement.remove();
        showMessage()
        saveData()
    }
});
const emptyMessage = document.createElement('p');
emptyMessage.textContent = 'No tienes tareas pendientes :V';
emptyMessage.className = 'message';
listContainer.parentElement.appendChild(emptyMessage)
function showMessage(){
    emptyMessage.style.display=listContainer.children.length=== 0 ? 'block' : 'none'
} 
function saveData(){
    localStorage.setItem('data', listContainer.innerHTML)
}
function showTask(){
    listContainer.innerHTML =  localStorage.getItem('data')
    showMessage()
}
document.addEventListener('keydown',(event)=>{
    if(event.key ==='Enter'){
        addTask()
    }
})
showTask()