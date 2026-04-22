// Task management, make we arrange the work like proper scholars
document.addEventListener('DOMContentLoaded', () => {
    const tasksList = document.getElementById('tasksList');
    const tasksTableBody = document.getElementById('tasksTableBody');

    // Updating the dashboard metrics, money for hand back for ground (Helper to update stats)
    const updateStats = () => {
        const progressValue = document.getElementById('progressValue');
        const progressBar = document.getElementById('progressBar');
        const completedCount = document.getElementById('completedCount');
        const pendingCount = document.getElementById('pendingCount');

        if (progressValue && progressBar) {
            const progress = ScholarTrack.getProgress();
            progressValue.textContent = `${progress}%`;
            progressBar.style.width = `${progress}%`;
        }

        if (completedCount) {
            const completed = ScholarTrack.tasks.filter(t => t.status === 'Completed').length;
            completedCount.textContent = `${completed} / ${ScholarTrack.tasks.length}`;
        }

        if (pendingCount) {
            const pending = ScholarTrack.tasks.filter(t => t.status !== 'Completed').length;
            pendingCount.textContent = pending.toString();
        }
    };

    const toggleTaskStatus = (taskId) => {
        const task = ScholarTrack.tasks.find(t => t.id === taskId);
        if (task) {
            task.status = task.status === 'Completed' ? 'In Progress' : 'Completed';
            ScholarTrack.saveTasks();
            
            // Re-render based on current view
            if (tasksList) renderDashboardTasks();
            if (tasksTableBody) {
                const statusFilter = document.getElementById('statusFilter');
                const categoryFilter = document.getElementById('categoryFilter');
                
                const filtered = ScholarTrack.tasks.filter(t => {
                    const statusMatch = statusFilter.value === 'all' || t.status === statusFilter.value;
                    const categoryMatch = categoryFilter.value === 'all' || t.category === categoryFilter.value;
                    return statusMatch && categoryMatch;
                });
                renderTasksTable(filtered);
            }
            updateStats();
        }
    };

    window.toggleTaskStatus = toggleTaskStatus;

    const renderDashboardTasks = () => {
        if (!tasksList) return;
        const upcomingTasks = ScholarTrack.tasks.filter(t => t.status !== 'Completed').slice(0, 7);
        
        if (upcomingTasks.length === 0) {
            tasksList.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 1rem;">All caught up! No upcoming tasks.</p>';
            return;
        }

        tasksList.innerHTML = upcomingTasks.map(task => `
            <div class="card" style="padding: 1rem; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h4 style="font-weight: 600;">${task.name}</h4>
                    <p style="font-size: 0.75rem; color: var(--text-muted);">Deadline: ${task.deadline}</p>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span style="padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.75rem; font-weight: 600; 
                        ${task.priority === 'High' ? 'background: #fee2e2; color: #ef4444;' : 'background: #fef3c7; color: #f59e0b;'}">
                        ${task.priority}
                    </span>
                    <button onclick="toggleTaskStatus(${task.id})" style="color: var(--primary); font-size: 0.75rem; font-weight: 600; background: none;">Complete</button>
                </div>
            </div>
        `).join('');
    };

    const renderTasksTable = (filteredTasks) => {
        if (!tasksTableBody) return;
        tasksTableBody.innerHTML = filteredTasks.map(task => `
            <tr style="border-bottom: 1px solid var(--border);">
                <td style="padding: 1rem 1.5rem; font-weight: 500;">${task.name}</td>
                <td style="padding: 1rem 1.5rem; color: var(--text-muted);">${task.category}</td>
                <td style="padding: 1rem 1.5rem;">${task.deadline}</td>
                <td style="padding: 1rem 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <span style="padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.75rem; font-weight: 600; 
                            ${task.status === 'Completed' ? 'background: #f0fdf4; color: var(--success);' : 
                              task.status === 'In Progress' ? 'background: #fefce8; color: var(--warning);' : 
                              'background: var(--bg-main); color: var(--text-muted);'}">
                            ${task.status}
                        </span>
                        <button onclick="toggleTaskStatus(${task.id})" style="color: var(--primary); font-size: 0.75rem; font-weight: 600; background: none;">
                            ${task.status === 'Completed' ? 'Undo' : 'Mark Done'}
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    };

    if (tasksList) {
        renderDashboardTasks();
        updateStats();
    }

    if (tasksTableBody) {
        const statusFilter = document.getElementById('statusFilter');
        const categoryFilter = document.getElementById('categoryFilter');

        const filterTasks = () => {
            const statusValue = statusFilter.value;
            const categoryValue = categoryFilter.value;

            const filtered = ScholarTrack.tasks.filter(task => {
                const statusMatch = statusValue === 'all' || task.status === statusValue;
                const categoryMatch = categoryValue === 'all' || task.category === categoryValue;
                return statusMatch && categoryMatch;
            });

            renderTasksTable(filtered);
        };

        statusFilter.addEventListener('change', filterTasks);
        categoryFilter.addEventListener('change', filterTasks);

        // Oya, load the table for the first time
        renderTasksTable(ScholarTrack.tasks);
        updateStats();
    }
});
