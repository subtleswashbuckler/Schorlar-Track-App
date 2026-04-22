// Omo, this na where the whole app structure dey live, thankgod for Ai help sha ... (Global App State)
const ScholarTrack = {
    currentUser: JSON.parse(localStorage.getItem('scholarTrackUser')) || null,
    
    tasks: (() => {
        const defaultTasks = [
            { id: 1, name: "Quarterly Report", category: "Academic", deadline: "2026-04-15", status: "Pending", priority: "High" },
            { id: 2, name: "Community Service", category: "Training", deadline: "2026-04-20", status: "In Progress", priority: "Medium" },
            { id: 3, name: "Final Project Draft", category: "Academic", deadline: "2026-05-01", status: "Pending", priority: "High" },
            { id: 4, name: "Workshop Attendance", category: "Training", deadline: "2026-04-10", status: "Completed", priority: "Low" },
            { id: 5, name: "Advanced Web Security", category: "Academic", deadline: "2026-05-15", status: "Pending", priority: "High" },
            { id: 6, name: "Networking Gala", category: "Academic", deadline: "2026-05-20", status: "Pending", priority: "Medium" },
            { id: 7, name: "Full-Stack Development Bootcamp", category: "Academic", deadline: "2026-06-10", status: "Pending", priority: "High" },
            { id: 8, name: "AI & Machine Learning Seminar", category: "Academic", deadline: "2026-06-15", status: "Pending", priority: "High" },
            { id: 9, name: "Scholar Networking Mixer", category: "Academic", deadline: "2026-06-25", status: "Pending", priority: "Medium" },
            { id: 10, name: "Cloud Computing Fundamentals", category: "Academic", deadline: "2026-07-05", status: "Pending", priority: "High" },
            { id: 11, name: "Ethical Leadership Workshop", category: "Academic", deadline: "2026-07-12", status: "Pending", priority: "Medium" },
            { id: 12, name: "UI/UX Design Masterclass", category: "Academic", deadline: "2026-07-20", status: "Pending", priority: "Low" },
            { id: 13, name: "Database Optimization", category: "Technology", deadline: "2026-07-25", status: "Pending", priority: "High" },
            { id: 14, name: "Mobile App Performance", category: "Technology", deadline: "2026-08-01", status: "Pending", priority: "Medium" },
            { id: 15, name: "Alumni Homecoming Event", category: "Social", deadline: "2026-08-10", status: "Pending", priority: "Medium" },
            { id: 16, name: "Cybersecurity Drill", category: "Technology", deadline: "2026-08-15", status: "Pending", priority: "High" },
            { id: 17, name: "Career Fair: Tech Edition", category: "Social", deadline: "2026-08-20", status: "Pending", priority: "Medium" },
            { id: 18, name: "Research Methodology Quiz", category: "Academic", deadline: "2026-08-25", status: "Pending", priority: "High" },
            { id: 19, name: "Entrepreneurship Summit", category: "Social", deadline: "2026-09-01", status: "Pending", priority: "High" },
            { id: 20, name: "Open Source Contribution", category: "Technology", deadline: "2026-09-05", status: "Pending", priority: "Medium" }
        ];
        const saved = JSON.parse(localStorage.getItem('st_tasks'));
        // If saved tasks exist but are few (legacy), merge or use defaults to ensure at least 12 shikina
        if (saved && saved.length >= defaultTasks.length) return saved;
        return defaultTasks;
    })(),

    saveTasks: function() {
        localStorage.setItem('st_tasks', JSON.stringify(this.tasks));
        
        // Oya, make we update the progress for the user profile too (Sync progress)
        if (this.currentUser && this.currentUser.role === 'scholar') {
            const currentProgress = this.getProgress();
            this.currentUser.progress = currentProgress;
            localStorage.setItem('scholarTrackUser', JSON.stringify(this.currentUser));
            
            // Make sure the master list sabi say something don change
            const allUsers = JSON.parse(localStorage.getItem('st_users')) || [];
            const userIndex = allUsers.findIndex(u => u.email === this.currentUser.email);
            if (userIndex !== -1) {
                allUsers[userIndex].progress = currentProgress;
                localStorage.setItem('st_users', JSON.stringify(allUsers));
            }
        }
    },

    getProgress: function() {
        if (this.tasks.length === 0) return 0;
        const completed = this.tasks.filter(t => t.status === 'Completed').length;
        return Math.round((completed / this.tasks.length) * 100);
    },
    
    announcements: JSON.parse(localStorage.getItem('st_announcements')) || [
        { id: 1, title: "Q3 Training Schedule Released", date: "2026-04-20", content: "The new training schedules for Q3 are now live. All scholars are required to review the new sessions and register for at least three technical workshops.", author: "Admin Sarah" },
        { id: 2, title: "Scholarship Renewal Window Open", date: "2026-04-22", content: "The annual scholarship renewal period has begun. Please ensure your current transcripts and recommendation letters are uploaded by the end of next month.", author: "Coordinators Office" },
        { id: 3, title: "Technical Onboarding: Phase II", date: "2026-04-23", content: "The schedule for Phase II of the technical onboarding program is now available. This session covers advanced database management and server-side logic.", author: "Training Team" },
        { id: 4, title: "Emergency System Maintenance", date: "2026-04-21", content: "We will be performing brief maintenance on the portation system tonight between 2:00 AM and 4:00 AM.", author: "IT Support" }
    ],
    
    scholars: JSON.parse(localStorage.getItem('st_users'))?.filter(u => u.role === 'scholar') || [
        { id: 1, name: "amba solomon", program: "data analyst", progress: 75, status: "Active" },
        { id: 2, name: "ebi padou", program: "web developer", progress: 90, status: "Active" },
        { id: 3, name: "albert thankgod", program: "web developer", progress: 45, status: "On Probation" },
        { id: 4, name: "daniel samuel", program: "Engineering", progress: 100, status: "Graduated" }
    ],

    logout: function() {
        localStorage.removeItem('scholarTrackUser');
        window.location.href = 'index.html';
    },

    checkAuth: function() {
        const path = window.location.pathname;
        const protectedRoutes = ['dashboard.html', 'tasks.html', 'announcements.html', 'profile.html', 'admin.html'];
        const isProtected = protectedRoutes.some(route => path.includes(route));
        
        if (isProtected) {
            if (!this.currentUser) {
                window.location.href = 'login.html';
            }
        }
    }
};

// loads all the necessary things when the page don land (DOMContentLoaded)
document.addEventListener('DOMContentLoaded', () => {
    ScholarTrack.checkAuth();
    
    const userNameDisplay = document.getElementById('userName');
    const userInitialsDisplay = document.getElementById('userInitials');
    const sidebarProfileIcon = document.getElementById('sidebarProfileIcon');

    if (ScholarTrack.currentUser) {
        if (userNameDisplay) userNameDisplay.textContent = ScholarTrack.currentUser.name;
        
        const avatarHtml = ScholarTrack.currentUser.profileImage 
            ? `<img src="${ScholarTrack.currentUser.profileImage}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`
            : null;

        if (userInitialsDisplay) {
            if (avatarHtml) {
                userInitialsDisplay.innerHTML = avatarHtml;
                userInitialsDisplay.style.background = 'transparent';
            } else {
                const initials = ScholarTrack.currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
                userInitialsDisplay.textContent = initials;
                userInitialsDisplay.style.background = '#fef3c7';
            }
        }

        if (sidebarProfileIcon && avatarHtml) {
            sidebarProfileIcon.innerHTML = avatarHtml;
        }
    }

    // Shifting things around for the public eyes... (Dynamic Navbar)
    const navLinks = document.getElementById('navLinks');
    const path = window.location.pathname;
    const isPublicPage = !path.includes('dashboard.html') && !path.includes('tasks.html') && !path.includes('announcements.html') && !path.includes('profile.html') && !path.includes('admin.html');
    
    if (navLinks && ScholarTrack.currentUser && isPublicPage && !path.includes('login.html') && !path.includes('Register.html')) {
        const homeLink = Array.from(navLinks.querySelectorAll('a')).find(a => a.textContent === 'Home')?.getAttribute('href') || 'index.html';
        const aboutLink = Array.from(navLinks.querySelectorAll('a')).find(a => a.textContent === 'About')?.getAttribute('href') || 'about.html';
        const contactLink = Array.from(navLinks.querySelectorAll('a')).find(a => a.textContent === 'Contact')?.getAttribute('href') || 'contact.html';

        navLinks.innerHTML = `
            <a href="${homeLink}" class="nav-link ${path.includes('index.html') ? 'active' : ''}" ${path.includes('index.html') ? 'style="color: var(--primary);"' : ''}>Home</a>
            <a href="${aboutLink}" class="nav-link ${path.includes('about.html') ? 'active' : ''}" ${path.includes('about.html') ? 'style="color: var(--primary);"' : ''}>About</a>
            <a href="${contactLink}" class="nav-link ${path.includes('contact.html') ? 'active' : ''}" ${path.includes('contact.html') ? 'style="color: var(--primary);"' : ''}>Contact</a>
            <a href="dashboard.html" class="btn-primary">Dashboard</a>
        `;

        const heroBtn = document.querySelector('.hero-btns .btn-primary');
        if (heroBtn) {
            heroBtn.setAttribute('href', 'dashboard.html');
            heroBtn.textContent = 'Go to Dashboard';
        }
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            ScholarTrack.logout();
        });
    }

    // updates the year, time no dey wait for anybody (Dynamic Copyright)
    const copyrightElement = document.getElementById('copyright');
    if (copyrightElement) {
        copyrightElement.innerHTML = `&copy; ${new Date().getFullYear()} ScholarTrack. All rights reserved.`;
    }

    // Mobile menu wahala... make we toggle am one time (Mobile Menu Toggle)
    const menuBtn = document.getElementById('menuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const sidebar = document.querySelector('.sidebar');
    
    // Inject mobile links if we are in a dashboard area
    if (mobileNav && ScholarTrack.currentUser && !isPublicPage) {
        const isScholar = ScholarTrack.currentUser.role === 'scholar';
        const profileUrl = isScholar ? 'profile.html' : 'admin-profile.html';
        
        let links = '';
        if (isScholar) {
            links = `
                <a href="dashboard.html" class="${path.includes('dashboard.html') ? 'active' : ''}">Dashboard</a>
                <a href="tasks.html" class="${path.includes('tasks.html') ? 'active' : ''}">Tasks</a>
                <a href="announcements.html" class="${path.includes('announcements.html') ? 'active' : ''}">Announcements</a>
                <a href="${profileUrl}" class="${path.includes('profile.html') ? 'active' : ''}">Profile</a>
            `;
        } else {
            links = `
                <a href="admin.html" class="${path.includes('admin.html') ? 'active' : ''}">Overview</a>
                <a href="admin-scholars.html" class="${path.includes('admin-scholars.html') ? 'active' : ''}">Scholars</a>
                <a href="admin-tasks.html" class="${path.includes('admin-tasks.html') ? 'active' : ''}">Tasks</a>
                <a href="admin-announcements.html" class="${path.includes('admin-announcements.html') ? 'active' : ''}">Announcements</a>
                <a href="${profileUrl}" class="${path.includes('admin-profile.html') ? 'active' : ''}">My Profile</a>
            `;
        }

        mobileNav.innerHTML = `
            ${links}
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border);">
                <a href="#" id="mobileLogoutBtn" style="color: var(--danger);">Logout</a>
            </div>
        `;

        const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
        if (mobileLogoutBtn) {
            mobileLogoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                ScholarTrack.logout();
            });
        }
    }

    if (menuBtn) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (mobileNav) mobileNav.classList.toggle('active');
            if (sidebar) sidebar.classList.toggle('active');
        });
    }

    // If you click outside the box, makes the menu travel back home (Close mobile menu)
    document.addEventListener('click', (e) => {
        if (mobileNav && mobileNav.classList.contains('active')) {
            if (!mobileNav.contains(e.target) && !menuBtn.contains(e.target)) {
                mobileNav.classList.remove('active');
            }
        }
        if (sidebar && sidebar.classList.contains('active')) {
            if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });

    // Once you click a link, no need to keep the menu open (Close mobile nav)
    if (mobileNav) {
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mobileNav.classList.remove('active'));
        });
    }
});

window.ScholarTrack = ScholarTrack; // Global fallback
export default ScholarTrack;
