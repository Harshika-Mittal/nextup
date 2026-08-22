document.addEventListener('DOMContentLoaded', () => {
    // Initial Tasks Data
    const tasks = [
        { id: 1, title: 'Read Chapter 4 of History Book', subject: 'history', completed: false },
        { id: 2, title: 'Complete Calculus Worksheet', subject: 'math', completed: true },
        { id: 3, title: 'Write Intro for Science Project', subject: 'science', completed: false },
        { id: 4, title: 'Analyze Poem "The Road Not Taken"', subject: 'english', completed: false }
    ];

    const taskList = document.getElementById('task-list');
    
    // Function to render tasks
    function renderTasks() {
        taskList.innerHTML = '';
        
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <div class="task-left">
                    <div class="task-check ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                        <i class='bx bx-check'></i>
                    </div>
                    <div class="task-details">
                        <h4>${task.title}</h4>
                        <div class="task-meta">
                            <span class="tag ${task.subject}">${task.subject}</span>
                        </div>
                    </div>
                </div>
                <button class="icon-btn" style="width: 32px; height: 32px;"><i class='bx bx-dots-vertical-rounded'></i></button>
            `;
            
            taskList.appendChild(li);
        });

        // Add event listeners to checkboxes
        document.querySelectorAll('.task-check').forEach(check => {
            check.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                toggleTaskComplete(id);
            });
        });
    }

    // Toggle Task Complete Status
    function toggleTaskComplete(id) {
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            renderTasks();
        }
    }

    // Initialize tasks
    renderTasks();

    // Modal Logic
    const modal = document.getElementById('task-modal');
    const addBtn = document.getElementById('add-task-btn');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.getElementById('add-task-form');

    addBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const titleInput = document.getElementById('task-title').value;
        const subjectInput = document.getElementById('task-subject').value;
        
        if (titleInput.trim() !== '') {
            const newTask = {
                id: tasks.length + 1,
                title: titleInput,
                subject: subjectInput,
                completed: false
            };
            
            tasks.unshift(newTask); // Add to top
            renderTasks();
            
            // Reset and close
            form.reset();
            modal.classList.remove('active');
        }
    });

    // Animate Progress Rings
    setTimeout(() => {
        const rings = document.querySelectorAll('.progress-ring');
        rings.forEach(ring => {
            const progress = parseInt(ring.getAttribute('data-progress'));
            const circle = ring.querySelector('.ring-fill');
            const circumference = 2 * Math.PI * 40; // r=40
            
            const offset = circumference - (progress / 100) * circumference;
            circle.style.strokeDashoffset = offset;
        });
    }, 500); // Slight delay for animation effect
});
