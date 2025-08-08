
// ///function declaration
// // function greeting() {
// //     console.log('Good morning class')
// // }

// ///function expression

// const greet = function() {
//     console.log('Good afternoon, Allen')
// }


// function greeting(name) {
//     console.log(`Good morning everyone, my name is ${name}`)
// }

// // const calcAge = (name, yearOfBirth) => {
// //     console.log(`Good morning everyone, my name is ${name} and i am ${2025 - yearOfBirth} years old`)
// // }


// // calcAge('Allen', 1998)
// // calcAge('comfort', 2002)
// // calcAge('Akin', 2000)
// // calcAge('Godfrey', 2001)

// // const calcAge = function (birthYear) {
// //     return 2025 - birthYear
// // }


// // const yearsUntilRetirement = function(birthYear, firstName)   {
// //     const age = calcAge(birthYear)
// //     const retirement = 65 - age


// //     if(retirement > 0) {
// //         console.log(`${firstName} retires in ${retirement}`)
// //     } else {
// //         console.log(`${firstName} has already retired`)
// //     }
// // }


// // console.log(yearsUntilRetirement(1998, 'Allen'))

// /////Array
// const friend1 = 'James'
// const friend2 = 'Margret'
// const friend3 = 'comfort'

// console.log(friend1, friend2, friend3)


// // console.log(friends[2])


// ////Basic Array methods
// const friends = ['James', 'Margret', 'Comfort', 'Hammed']
//  friends.push('Daniel') ///Add to the end
// // const newFriends = friends.unshift('Daniel') /// Add to the beginning

////DOM ELEMENTS SELECTION
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const totalTaskElement = document.getElementById('total-tasks');
const completedTask = document.getElementById('completed-tasks');
const pendingTask = document.getElementById('pending-tasks');
const filterButtons = document.querySelectorAll('.filter-btn');

let tasks = [];
let taskIdCounter = 1;
let currentFilter = 'all';

// Add button click event
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});
// Enable/Disable Add Button based on input
taskInput.addEventListener('input', function () {
    const isEmpty = this.value.trim() === "";
    addBtn.disabled = isEmpty;
});

///////////// Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', function () {
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentFilter = this.dataset.filter;
        renderTask();
    });
});
////////// this was the main issue i was facing i had to change it from
/////////  const to function and take of the arrow function
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task');
        return;
    }

    const task = {
        id: taskIdCounter++,
        text: taskText,
        completed: false,
        createdAt: new Date()
    };

    tasks.push(task);
    taskInput.value = "";
    addBtn.disabled = true;

    renderTask();
};

const toggleTask = (taskId) => {
    const task = tasks.find(task => task.id === taskId);
    if (task) {
        task.completed = !task.completed;
        renderTask();
    }
};
//////delete button
const deleteTask = (taskId) => {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(task => task.id !== taskId);
        renderTask();
    }
};

/////////edid buttons
const editTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
//////////// enables edit feature work 
    const newText = prompt('Edit your task:', task.text);
    if (newText !== null && newText.trim() !== '') {
        task.text = newText.trim();
        renderTask();
    }
};

const renderTask = () => {
    taskList.innerHTML = '';

    let filteredTasks = tasks;
    if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (currentFilter === 'pending') {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (filteredTasks.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }

    filteredTasks.forEach(task => {
        const li = createTask(task);
        taskList.appendChild(li);
    });

    updateStats();
};
/////// sir!!!! to be honest here i dont know what's going on i got some help from my Ai 
/////// i don't have much time right now cause the job i'm on is very engaging right now 
//////// but with time i will understand them all.
////////// i wanna thank you for your toturing service it's really helping me i have learnt alot 
///////// from your class. from start to finish i love this classes but the javascript class is "hmmmm" 😅😅 
///////// but alltogether i hope for the best. 
const createTask = (task) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.setAttribute('data-id', task.id);

    const taskContent = document.createElement('div');
    taskContent.className = 'task-content';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.className = `task-text ${task.completed ? 'completed' : ''}`;
    span.textContent = task.text;

    const editBtn = document.createElement('button');
    editBtn.className = 'btn edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => editTask(task.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    taskContent.appendChild(checkbox);
    taskContent.appendChild(span);
    taskContent.appendChild(editBtn);
    taskContent.appendChild(deleteBtn);

    li.appendChild(taskContent);

    return li;
};

const updateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalTaskElement.textContent = total;
    completedTask.textContent = completed;
    pendingTask.textContent = pending;
};

const init = () => {
    addBtn.disabled = true;
    renderTask();
};

init();
