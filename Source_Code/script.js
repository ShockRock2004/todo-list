document.addEventListener('DOMContentLoaded',()=>
    {
        const taskInput=document.getElementById('task-input');
        const addTaskBtn=document.getElementById('add-task-btn');
        const taskList=document.getElementById('task-list');
        const emptyImage=document.querySelector('.empty-image');
        const todosContainer=document.querySelector('.todos-container');
        const progressBar=document.getElementById('progress');
        const progressNumbers=document.getElementById('numbers');

        const toggleEmptyState=()=>
        {
            const taskCount = taskList.querySelectorAll('li').length;

            emptyImage.style.display=taskCount===0?'block':'none';
            
        };
        
        const updateProgress=()=>
        {
            const totalTasks=taskList.querySelectorAll('li').length;
            const completedTasks=taskList.querySelectorAll('.checkbox:checked').length;

            const percentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
            progressBar.style.width=`${percentage}%`;
            progressNumbers.textContent=`${completedTasks}/${totalTasks}`;

            if(totalTasks>0 && completedTasks===totalTasks)
                {
                    Confetti();
                } 
        };
        
        const saveTaskToLocalStorage = () => 
        {
            const tasks = Array.from(taskList.querySelectorAll('li')).map(li => ({
            text: li.querySelector('span').textContent,
            completed: li.querySelector('.checkbox').checked
            }));
            localStorage.setItem('tasks', JSON.stringify(tasks));
        };

        const loadTasksFromLocalStorage = () =>
        {
            const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
            savedTasks.forEach(({ text, completed }) => addTask(text, completed, true));
            toggleEmptyState();
            updateProgress();
        };

        const addTask=(text,completed=false,isLoaded=false)=>
        {
            const taskText=text||taskInput.value.trim();
            if(!taskText)
            {
                return;
            }
            const li=document.createElement('li')
            li.innerHTML=`
            <input type="checkbox" class="checkbox" ${completed ? 'checked':''}/>
            <span>${taskText}</span>
            <div class="task-buttons">
                <button class="edit-btn"><i class="fa fa-pencil" aria-hidden="true"></i></button>
                <button class="delete-btn"><i class="fa fa-trash" aria-hidden="true"></i></button>
            </div>`;

            const checkbox=li.querySelector('.checkbox');
            const editBtn=li.querySelector('.edit-btn');

            if(completed)
            {
                li.classList.add('completed');
                editBtn.disabled=true;
                editBtn.style.opacity='0.5';
                editBtn.style.pointerEvents='none';

            }

            checkbox.addEventListener('change',()=>
            {
                const isChecked=checkbox.checked;
                li.classList.toggle('completed',isChecked);

                editBtn.disabled=isChecked;
                editBtn.style.opacity=isChecked ? '0.5' : '1';
                editBtn.style.pointerEvents=isChecked?'none':'auto';
                updateProgress();
                saveTaskToLocalStorage();
            });

            editBtn.addEventListener('click',()=>
            {
                if(!checkbox.checked)
                {
                    taskInput.value=li.querySelector('span').textContent;
                    li.remove();
                    toggleEmptyState();
                    updateProgress();
                    saveTaskToLocalStorage();
                }
            });

            li.querySelector('.delete-btn').addEventListener('click',()=>
            {
                li.remove();
                toggleEmptyState();
                updateProgress();
                saveTaskToLocalStorage();
            });
            
            taskList.appendChild(li);
            taskInput.value='';
            toggleEmptyState();
            if(!isLoaded)
            {
                updateProgress();
            saveTaskToLocalStorage();
            }
            
        };

        addTaskBtn.addEventListener('click',(e)=>
            {
                e.preventDefault();
                addTask();
            });
        taskInput.addEventListener('keypress',(e)=>
        {           
            if(e.key==='Enter')
            {
                 e.preventDefault();
                addTask();
            }
        });
        toggleEmptyState();
        loadTasksFromLocalStorage();
    }
);

const Confetti = () =>
{
    const defaults = {
        spread: 360,
        ticks: 50,
        gravity: 0,
        decay: 0.94,
        startVelocity: 30,
        shapes: ["star"],
        colors: ["00BFFF", "2CC0E1", "85CBE8", "BDE6ED", "FFFFFF"]
    };

    function shoot() {
        confetti({
            ...defaults,
            particleCount: 40,
            scalar: 1.2,
            shapes: ["star"]
        });

        confetti({
            ...defaults,
            particleCount: 10,
            scalar: 0.75,
            shapes: ["circle"]
        });
    }
    setTimeout(shoot, 0);
    setTimeout(shoot, 100);
    setTimeout(shoot, 200);
};
