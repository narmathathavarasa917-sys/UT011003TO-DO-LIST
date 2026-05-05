let Tasks = JSON.parse(localStorage.getItem('StudentTask')) || [];
let currentfilter = 'all'; // FIX: must match filter values

// DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const tasklist = document.getElementById('tasklist');
const filterbtns = document.querySelectorAll('.filter-btn');
const taskcount = document.getElementById('taskcount');
const clearData = document.getElementById('addClear');
const dateinput = document.getElementById('dateinput');


// save to local storage
const saveTasks = () => {
    localStorage.setItem('StudentTask', JSON.stringify(Tasks));
};


//renderTask
const renderTask = () => {
    tasklist.innerHTML = '';

    let filteredTask = Tasks;

    if (currentfilter === 'pending') {
        filteredTask = Tasks.filter(task => !task.completed);
    } else if (currentfilter === 'completed') {
        filteredTask = Tasks.filter(task => task.completed);
    }

    filteredTask.forEach(task => {
        const li = document.createElement('li');

        const today =new Date();
        today.setHours(0,0,0,0);
        const taskDate = task.date ? new Date(task.date) : null;
        const isOverdue = taskDate && taskDate < today && !task.completed;

        li.className =`task-item 
        ${task.completed ? 'completed': ''}
        ${isOverdue ? 'overdue' : ''}`;
        

        const formattedDate = new Date (task.date).toLocaleDateString('en-GB',{
            day:'numeric',
            month:'short',
            year:'numeric'

        });

        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
            <div class = "task-details">
            <span class ="task-text" data-id="${task.id}">${task.text}</span>
            <span class ="task-date">${formattedDate}</span>
            </div>
            <button class="delete-btn" data-id="${task.id}">Delete</button>
        `;
        tasklist.appendChild(li);
    });

    //task counter
    const remainingTasks = Tasks.filter(task => !task.completed).length;
    taskcount.textContent = `${remainingTasks} task${remainingTasks !== 1 ? 's' : ''} left`;
};

     

// Add Task
const AddTask = () => {
    const text = taskInput.value.trim();
    const date = dateinput.value;
    if (text === '') {
        alert('please enter a task!');
        return;
    }

    if (date === ''){
        alert('please select a deadline !');
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        date: date,
        completed: false
    };
    

Tasks.push(newTask);
    saveTasks();
    taskInput.value = '';
    dateinput.value = '';
    renderTask();
};

// Toggle + Delete
tasklist.addEventListener('click', (e) => {
    const id = Number(e.target.dataset.id);

    // toggle
    if (e.target.type === 'checkbox' ) {
        Tasks = Tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveTasks();
        renderTask();
    }

    // delete (FIX: classList)
    if (e.target.classList.contains('delete-btn')) {
        Tasks = Tasks.filter(task => task.id !== id);
        saveTasks();
        renderTask();
    }
});

// clear all
clearData.addEventListener('click', () => {
    Tasks = [];
    saveTasks();
    renderTask();
});

//  Filter buttons 
filterbtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterbtns.forEach(b => b.classList.remove('active')); // FIX
        btn.classList.add('active'); // FIX

        currentfilter = btn.dataset.filter.toLowerCase(); // FIX important
        renderTask();
    });
});

// events
addBtn.addEventListener('click', AddTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') AddTask();
});

// initial render
renderTask();