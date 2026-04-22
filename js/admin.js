// Admin Oga logic... strictly for those wey get access lol asidses divine of course!
document.addEventListener('DOMContentLoaded', () => {
    const scholarsTableBody = document.getElementById('scholarsTableBody');
    const scholarModal = document.getElementById('scholarModal');
    const closeScholarModal = document.getElementById('closeScholarModal');
    const scholarForm = document.getElementById('scholarForm');
    
    // Task elements
    const adminTasksTableBody = document.getElementById('adminTasksTableBody');
    const taskModal = document.getElementById('taskModal');
    const closeTaskModal = document.getElementById('closeTaskModal');
    const adminTaskForm = document.getElementById('adminTaskForm');
    const addNewTaskBtn = document.getElementById('addNewTaskBtn');
    
    // Announcement elements
    const adminAnnouncementForm = document.getElementById('adminAnnouncementForm');
    
    // Search elements
    const scholarSearch = document.getElementById('scholarSearch');
    
    // Stats elements
    const statTotalScholars = document.getElementById('statTotalScholars');
    const statTotalPrograms = document.getElementById('statTotalPrograms');
    const statAvgProgress = document.getElementById('statAvgProgress');
    const statTotalTasks = document.getElementById('statTotalTasks');

    const scholarNameDetail = document.getElementById('scholarNameDetail');
    const editScholarEmail = document.getElementById('editScholarEmail');
    const adminEditGpa = document.getElementById('adminEditGpa');
    const adminEditGraduation = document.getElementById('adminEditGraduation');
    const adminEditStatus = document.getElementById('adminEditStatus');

    // Holding the data down like a boss (State)
    let currentScholars = [];
    let currentTasks = [];

    const loadData = () => {
        currentScholars = JSON.parse(localStorage.getItem('st_users'))?.filter(u => u.role === 'scholar') || [];
        currentTasks = JSON.parse(localStorage.getItem('st_tasks')) || [];
    };

    const updateAdminStats = () => {
        statTotalScholars.textContent = currentScholars.length;
        
        const programs = [...new Set(currentScholars.map(s => s.program || s.major).filter(Boolean))];
        statTotalPrograms.textContent = programs.length;
        
        const totalProgress = currentScholars.reduce((sum, s) => sum + (s.progress || 0), 0);
        statAvgProgress.textContent = `${Math.round(totalProgress / (currentScholars.length || 1))}%`;
        
        statTotalTasks.textContent = currentTasks.length;
    };

    const renderCharts = () => {
        const taskStatusChart = document.getElementById('taskStatusChart');
        const scholarStatusChart = document.getElementById('scholarStatusChart');
        
        if (!taskStatusChart || !scholarStatusChart) return;

        // Checking how many tasks don finish and those wey still dey pending (Task Distribution)
        const taskStats = {
            'Pending': currentTasks.filter(t => t.status === 'Pending').length,
            'In Progress': currentTasks.filter(t => t.status === 'In Progress').length,
            'Completed': currentTasks.filter(t => t.status === 'Completed').length
        };
        const maxTask = Math.max(...Object.values(taskStats), 1);

        taskStatusChart.innerHTML = Object.entries(taskStats).map(([status, count]) => `
            <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
                <div style="width: 40px; height: ${(count/maxTask)*100}%; background: ${status === 'Completed' ? 'var(--success)' : status === 'In Progress' ? 'var(--warning)' : 'var(--border)'}; border-radius: 4px; min-height: 4px;"></div>
                <span style="font-size: 0.75rem; font-weight: 600;">${count}</span>
                <span style="font-size: 0.65rem; color: var(--text-muted); text-align: center;">${status}</span>
            </div>
        `).join('');

        // Seeing who dey active and wey don graduate (Scholar Status)
        const scholarStats = {
            'Active': currentScholars.filter(s => s.status === 'Active' || !s.status).length,
            'Probation': currentScholars.filter(s => s.status === 'On Probation').length,
            'Graduated': currentScholars.filter(s => s.status === 'Graduated').length
        };
        const maxScholar = Math.max(...Object.values(scholarStats), 1);

        scholarStatusChart.innerHTML = Object.entries(scholarStats).map(([status, count]) => `
            <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
                <div style="width: 40px; height: ${(count/maxScholar)*100}%; background: ${status === 'Active' ? 'var(--primary)' : status === 'Graduated' ? 'var(--success)' : '#ef4444'}; border-radius: 4px; min-height: 4px;"></div>
                <span style="font-size: 0.75rem; font-weight: 600;">${count}</span>
                <span style="font-size: 0.65rem; color: var(--text-muted); text-align: center;">${status}</span>
            </div>
        `).join('');
    };

    const renderScholars = (filter = '') => {
        if (!scholarsTableBody) return;
        
        let filtered = currentScholars.filter(s => 
            s.name.toLowerCase().includes(filter.toLowerCase()) || 
            (s.program || s.major || '').toLowerCase().includes(filter.toLowerCase())
        );

        // Show the scholars wey get the highest points for the overview page
        if (window.location.pathname.includes('admin.html') && !window.location.pathname.includes('admin-')) {
            filtered = [...filtered].sort((a,b) => (b.progress || 0) - (a.progress || 0)).slice(0, 5);
        }

        scholarsTableBody.innerHTML = filtered.map(scholar => `
            <tr onclick="openScholarEdit('${scholar.email}')" style="border-bottom: 1px solid var(--border); cursor: pointer; hover: background: var(--bg-main);">
                <td style="padding: 1rem 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--border); color: var(--text-muted); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.75rem; overflow: hidden;">
                            ${scholar.profileImage ? `<img src="${scholar.profileImage}" style="width:100%; height:100%; object-fit:cover;">` : scholar.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span style="font-weight: 500;">${scholar.name}</span>
                    </div>
                </td>
                <td style="padding: 1rem 1.5rem; color: var(--text-muted);">${scholar.program || scholar.major || 'Not set'}</td>
                <td style="padding: 1rem 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <div style="flex: 1; min-width: 100px; height: 6px; background: var(--border); border-radius: 3px; overflow: hidden;">
                            <div style="width: ${scholar.progress || 0}%; height: 100%; background: var(--primary);"></div>
                        </div>
                        <span style="font-size: 0.75rem; font-weight: 600;">${scholar.progress || 0}%</span>
                    </div>
                </td>
                <td style="padding: 1rem 1.5rem;">
                    <span style="padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.75rem; font-weight: 600; 
                        ${scholar.status === 'Active' ? 'background: #f0fdf4; color: var(--success);' : 
                          scholar.status === 'Graduated' ? 'background: #fefce8; color: var(--warning);' : 
                          'background: #fff1f2; color: #e11d48;'}">
                        ${scholar.status || 'Active'}
                    </span>
                </td>
            </tr>
        `).join('');
    };

    const renderAdminTasks = () => {
        if (!adminTasksTableBody) return;
        
        let tasksToRender = [...currentTasks];

        // Just show a small list for the main dashboard, no need to overdo am
        if (window.location.pathname.includes('admin.html') && !window.location.pathname.includes('admin-')) {
            tasksToRender = tasksToRender.slice(0, 6);
            
            adminTasksTableBody.innerHTML = tasksToRender.map(task => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border); last-child: border-bottom: none;">
                    <div>
                        <p style="font-weight: 600; font-size: 0.875rem;">${task.name}</p>
                        <p style="font-size: 0.75rem; color: var(--text-muted);">${task.category}</p>
                    </div>
                    <span style="font-size: 0.75rem; font-weight: 600; padding: 0.25rem 0.5rem; border-radius: 4px; background: ${task.status === 'Completed' ? '#f0fdf4' : '#fff7ed'}; color: ${task.status === 'Completed' ? 'var(--success)' : 'var(--warning)'}; border: 1px solid currentColor;">
                        ${task.status}
                    </span>
                </div>
            `).join('');
            return;
        }
        
        adminTasksTableBody.innerHTML = tasksToRender.map(task => `
            <tr style="border-bottom: 1px solid var(--border);">
                <td style="padding: 1rem 1.5rem; font-weight: 500;">${task.name}</td>
                <td style="padding: 1rem 1.5rem; color: var(--text-muted); font-size: 0.75rem;">${task.category}</td>
                <td style="padding: 1rem 1.5rem; font-size: 0.75rem;">${task.deadline}</td>
                <td style="padding: 1rem 1.5rem;">
                    <select onchange="updateTaskStatus(${task.id}, this.value)" style="padding: 0.25rem 0.5rem; border: 1px solid var(--border); border-radius: 4px; font-size: 0.75rem; background: white; outline: none;">
                        <option value="Pending" ${task.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="In Progress" ${task.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                        <option value="Completed" ${task.status === 'Completed' ? 'selected' : ''}>Completed</option>
                    </select>
                </td>
                <td style="padding: 1rem 1.5rem;">
                    <div style="display: flex; gap: 0.75rem;">
                        <button onclick="openTaskEdit(${task.id})" style="color: var(--primary); font-size: 0.75rem; font-weight: 600; background: none; cursor: pointer;">Edit</button>
                        <button onclick="deleteTask(${task.id})" style="color: #e11d48; font-size: 0.75rem; font-weight: 600; background: none; cursor: pointer;">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    };

    const renderAdminAnnouncements = () => {
        const adminAnnouncementsList = document.getElementById('adminAnnouncementsList');
        if (!adminAnnouncementsList) return;

        const announcements = JSON.parse(localStorage.getItem('st_announcements')) || [];
        
        if (announcements.length === 0) {
            adminAnnouncementsList.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 1rem;">No announcements posted yet.</p>';
            return;
        }

        adminAnnouncementsList.innerHTML = announcements.map(ann => `
            <div style="padding: 1rem; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: flex-start;">
                <div style="flex: 1;">
                    <h4 style="font-weight: 700;">${ann.title}</h4>
                    <p style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.5rem;">Posted on ${ann.date}</p>
                    <p style="font-size: 0.875rem; color: var(--text-main); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${ann.content}</p>
                </div>
                <button onclick="deleteAnnouncement(${ann.id})" style="color: #e11d48; font-size: 0.75rem; font-weight: 600; background: none; cursor: pointer; padding: 0.5rem;">Delete</button>
            </div>
        `).join('');
    };

    window.deleteAnnouncement = (id) => {
        if (confirm('Delete this announcement?')) {
            const announcements = JSON.parse(localStorage.getItem('st_announcements')) || [];
            const filtered = announcements.filter(a => a.id !== id);
            localStorage.setItem('st_announcements', JSON.stringify(filtered));
            refreshAll();
        }
    };

    window.openScholarEdit = (email) => {
        const scholar = currentScholars.find(u => u.email === email);
        if (scholar) {
            scholarNameDetail.textContent = scholar.name;
            editScholarEmail.value = scholar.email;
            adminEditGpa.value = scholar.gpa || '';
            adminEditGraduation.value = scholar.graduation || '';
            adminEditStatus.value = scholar.status || 'Active';
            scholarModal.classList.add('active');
        }
    };

    window.openTaskEdit = (taskId) => {
        const task = currentTasks.find(t => t.id === taskId);
        if (task) {
            document.getElementById('taskModalTitle').textContent = 'Edit Task';
            document.getElementById('editTaskId').value = task.id;
            document.getElementById('adminTaskName').value = task.name;
            document.getElementById('adminTaskCategory').value = task.category;
            document.getElementById('adminTaskDeadline').value = task.deadline;
            document.getElementById('adminTaskStatus').value = task.status;
            document.getElementById('adminTaskPriority').value = task.priority || 'Medium';
            taskModal.classList.add('active');
        }
    };

    window.updateTaskStatus = (taskId, newStatus) => {
        const index = currentTasks.findIndex(t => t.id === taskId);
        if (index !== -1) {
            currentTasks[index].status = newStatus;
            localStorage.setItem('st_tasks', JSON.stringify(currentTasks));
            
            // Oya, sync the progress for everyone since task don change
            const users = JSON.parse(localStorage.getItem('st_users')) || [];
            const completedCount = currentTasks.filter(t => t.status === 'Completed').length;
            const newProgress = Math.round((completedCount / (currentTasks.length || 1)) * 100);
            
            users.forEach(u => {
                if (u.role === 'scholar') u.progress = newProgress;
            });
            localStorage.setItem('st_users', JSON.stringify(users));
            
            // If the current admin is also a scholar (somehow), update session too
            const currentSessionUser = JSON.parse(localStorage.getItem('scholarTrackUser'));
            if (currentSessionUser && currentSessionUser.role === 'scholar') {
                currentSessionUser.progress = newProgress;
                localStorage.setItem('scholarTrackUser', JSON.stringify(currentSessionUser));
            }
            
            refreshAll();
        }
    };

    window.deleteTask = (taskId) => {
        if (confirm('Are you sure you want to delete this task?')) {
            currentTasks = currentTasks.filter(t => t.id !== taskId);
            localStorage.setItem('st_tasks', JSON.stringify(currentTasks));
            refreshAll();
        }
    };

    if (addNewTaskBtn) {
        addNewTaskBtn.addEventListener('click', () => {
            document.getElementById('taskModalTitle').textContent = 'Create New Task';
            document.getElementById('editTaskId').value = '';
            adminTaskForm.reset();
            taskModal.classList.add('active');
        });
    }

    if (scholarSearch) {
        scholarSearch.addEventListener('input', (e) => {
            renderScholars(e.target.value);
        });
    }

    if (closeScholarModal) closeScholarModal.addEventListener('click', () => scholarModal.classList.remove('active'));
    if (closeTaskModal) closeTaskModal.addEventListener('click', () => taskModal.classList.remove('active'));

    if (scholarForm) {
        scholarForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = editScholarEmail.value;
            const users = JSON.parse(localStorage.getItem('st_users')) || [];
            const index = users.findIndex(u => u.email === email);

            if (index !== -1) {
                users[index].gpa = parseFloat(adminEditGpa.value) || null;
                users[index].graduation = adminEditGraduation.value;
                users[index].status = adminEditStatus.value;
                
                localStorage.setItem('st_users', JSON.stringify(users));
                
                const currentSessionUser = JSON.parse(localStorage.getItem('scholarTrackUser'));
                if (currentSessionUser && currentSessionUser.email === email) {
                    localStorage.setItem('scholarTrackUser', JSON.stringify(users[index]));
                }

                scholarModal.classList.remove('active');
                refreshAll();
            }
        });
    }

    if (adminTaskForm) {
        adminTaskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const taskId = document.getElementById('editTaskId').value;
            const taskData = {
                id: taskId ? parseInt(taskId) : Date.now(),
                name: document.getElementById('adminTaskName').value,
                category: document.getElementById('adminTaskCategory').value,
                deadline: document.getElementById('adminTaskDeadline').value,
                status: document.getElementById('adminTaskStatus').value,
                priority: document.getElementById('adminTaskPriority').value
            };

            if (taskId) {
                const index = currentTasks.findIndex(t => t.id === parseInt(taskId));
                if (index !== -1) currentTasks[index] = taskData;
            } else {
                currentTasks.push(taskData);
            }

            localStorage.setItem('st_tasks', JSON.stringify(currentTasks));

            // Oya, recalculate progress for all scholars since task list don change
            const users = JSON.parse(localStorage.getItem('st_users')) || [];
            const completedCount = currentTasks.filter(t => t.status === 'Completed').length;
            const newProgress = Math.round((completedCount / (currentTasks.length || 1)) * 100);
            
            users.forEach(u => {
                if (u.role === 'scholar') u.progress = newProgress;
            });
            localStorage.setItem('st_users', JSON.stringify(users));

            taskModal.classList.remove('active');
            refreshAll();
        });
    }

    if (adminAnnouncementForm) {
        adminAnnouncementForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const announcements = JSON.parse(localStorage.getItem('st_announcements')) || [];
            const newAnn = {
                id: Date.now(),
                title: document.getElementById('annTitle').value,
                content: document.getElementById('annContent').value,
                date: new Date().toISOString().split('T')[0],
                author: "Admin Sarah" // 
            };
            
            announcements.unshift(newAnn);
            localStorage.setItem('st_announcements', JSON.stringify(announcements));
            alert("Announcement posted successfully!");
            adminAnnouncementForm.reset();
            refreshAll();
        });
    }

    const refreshAll = () => {
        loadData();
        if (statTotalScholars) updateAdminStats();
        renderCharts();
        renderScholars(scholarSearch ? scholarSearch.value : '');
        renderAdminTasks();
        renderAdminAnnouncements();
    };

    refreshAll();
});
