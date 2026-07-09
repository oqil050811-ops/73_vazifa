const taskInput = document.getElementById('taskInput')
const addtaskButton = document.getElementById('addtaskButton')
const tasks = document.getElementById('tasks')

addtaskButton .addEventListener('click', () => {
    const taskText = taskInput.value.trim();

    const taskDiv = document.createElement('div')
    taskDiv.textContent = taskText;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'delete'
    deleteButton.addEventListener('click', () => {
        taskDiv.remove()
    })

    taskDiv.appendChild(deleteButton)
    tasks.appendChild(taskDiv);

    taskInput.value = '';
})

const Innerbtn = document.getElementById("Darkbtn");

Innerbtn.addEventListener("click",  () => {
    document.body.classList.toggle("dark");
});