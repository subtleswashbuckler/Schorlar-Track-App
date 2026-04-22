// Admin Profile management... keep the Oga's details sharp! (Admin Profile Logic)
document.addEventListener('DOMContentLoaded', () => {
    const user = ScholarTrack.currentUser;
    if (!user || user.role !== 'admin') {
        window.location.href = 'login.html';
        return;
    }

    // UI Elements - Display
    const profileNameDisplay = document.getElementById('profileNameDisplay');
    const displayName = document.getElementById('displayName');
    const displayEmail = document.getElementById('displayEmail');
    const avatarInitials = document.getElementById('avatarInitials');
    const avatarImage = document.getElementById('avatarImage');
    const imageUpload = document.getElementById('imageUpload');

    // UI Elements - Modal
    const profileModal = document.getElementById('profileModal');
    const closeProfileModal = document.getElementById('closeProfileModal');
    const profileForm = document.getElementById('profileForm');
    const editPersonalBtn = document.getElementById('editPersonalBtn');
    const editName = document.getElementById('editName');

    // Make sure the oga details are showing well (Initialize Page)
    const initProfile = () => {
        profileNameDisplay.textContent = user.name;
        displayName.textContent = user.name;
        displayEmail.textContent = user.email;

        // Avatar Initials
        avatarInitials.textContent = user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

        // Load saved image from localStorage
        if (user.profileImage) {
            avatarImage.src = user.profileImage;
            avatarImage.style.display = 'block';
            avatarInitials.style.display = 'none';
        }
    };

    initProfile();

    // Handling the pop up for editing (Modal Handlers)
    const openModal = () => {
        profileModal.classList.add('active');
        editName.value = user.name;
    };

    if (editPersonalBtn) editPersonalBtn.addEventListener('click', openModal);

    if (closeProfileModal) {
        closeProfileModal.addEventListener('click', () => {
            profileModal.classList.remove('active');
        });
    }

    // Form Submission - Update the Oga's name correctly
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        user.name = editName.value;

        saveUserData(user);
        initProfile();
        profileModal.classList.remove('active');
        
        // Update header name display
        const headerUserName = document.getElementById('userName');
        if (headerUserName) headerUserName.textContent = user.name;
        
        // Update navbar initials
        const navbarIcon = document.getElementById('userInitials');
        if (navbarIcon && !user.profileImage) {
            navbarIcon.textContent = user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
        }
    });

    // Image Upload - Make the admin look fresh!
    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64Image = event.target.result;
                user.profileImage = base64Image;
                
                // Update UI immediately
                avatarImage.src = base64Image;
                avatarImage.style.display = 'block';
                avatarInitials.style.display = 'none';
                
                // Update navbar and sidebar icons
                const navbarIcon = document.getElementById('userInitials');
                if (navbarIcon) {
                    navbarIcon.innerHTML = `<img src="${base64Image}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
                    navbarIcon.style.background = 'transparent';
                }

                const sidebarProfileIcon = document.getElementById('sidebarProfileIcon');
                if (sidebarProfileIcon) {
                    sidebarProfileIcon.innerHTML = `<img src="${base64Image}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
                }
                
                saveUserData(user);
            };
            reader.readAsDataURL(file);
        }
    });

    // Make sure the master list sabi say something don change (Save helper)
    const saveUserData = (updatedUser) => {
        // 1. Current Session
        localStorage.setItem('scholarTrackUser', JSON.stringify(updatedUser));
        ScholarTrack.currentUser = updatedUser;

        // 2. Master List
        const users = JSON.parse(localStorage.getItem('st_users')) || [];
        const index = users.findIndex(u => u.email === updatedUser.email);
        if (index !== -1) {
            users[index] = updatedUser;
            localStorage.setItem('st_users', JSON.stringify(users));
        }
    };
});
