// Profile management... arrange your face and details well (Profile Management Logic)
document.addEventListener('DOMContentLoaded', () => {
    const user = ScholarTrack.currentUser;
    if (!user) return;

    // UI Elements - Display
    const profileNameDisplay = document.getElementById('profileNameDisplay');
    const profileScholarIdDisplay = document.getElementById('profileScholarIdDisplay');
    const displayName = document.getElementById('displayName');
    const displayEmail = document.getElementById('displayEmail');
    const displayPhone = document.getElementById('displayPhone');
    const displayDob = document.getElementById('displayDob');
    const displayUniversity = document.getElementById('displayUniversity');
    const displayMajor = document.getElementById('displayMajor');
    const displayGpa = document.getElementById('displayGpa');
    const displayGraduation = document.getElementById('displayGraduation');
    const avatarInitials = document.getElementById('avatarInitials');
    const avatarImage = document.getElementById('avatarImage');
    const imageUpload = document.getElementById('imageUpload');

    // UI Elements - Modal
    const profileModal = document.getElementById('profileModal');
    const closeProfileModal = document.getElementById('closeProfileModal');
    const profileForm = document.getElementById('profileForm');
    const profileModalTitle = document.getElementById('profileModalTitle');
    const personalFields = document.getElementById('personalFields');
    const academicFields = document.getElementById('academicFields');
    const editPersonalBtn = document.getElementById('editPersonalBtn');
    const editAcademicBtn = document.getElementById('editAcademicBtn');

    // Modal Inputs
    const editName = document.getElementById('editName');
    const editPhone = document.getElementById('editPhone');
    const editDob = document.getElementById('editDob');
    const editUniversity = document.getElementById('editUniversity');
    const editMajor = document.getElementById('editMajor');
    const editGpa = document.getElementById('editGpa');
    const editGraduation = document.getElementById('editGraduation');

    let currentEditingSection = 'personal';

    // Fill the page with the scholar's gist (Initialize Page Data)
    const initProfile = () => {
        profileNameDisplay.textContent = user.name;
        profileScholarIdDisplay.textContent = `Scholar ID: ${user.scholarId || 'PENDING'} • ${user.cohort || 'General'} Cohort`;
        displayName.textContent = user.name;
        displayEmail.textContent = user.email;
        displayPhone.textContent = user.phone || 'Not provided';
        displayDob.textContent = user.dob || 'Not provided';
        displayUniversity.textContent = user.university || 'Not provided';
        displayMajor.textContent = user.major || 'Not provided';
        displayGpa.textContent = user.gpa ? `${user.gpa} / 5.0` : 'Not provided';
        displayGraduation.textContent = user.graduation || 'Not provided';

        // Avatar Initials
        avatarInitials.textContent = user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

        // Load saved image from localStorage if exists
        if (user.profileImage) {
            avatarImage.src = user.profileImage;
            avatarImage.style.display = 'block';
            avatarInitials.style.display = 'none';
        }
    };

    initProfile();

    // Handling the pop up for editing... no carry last! (Modal Handlers)
    const openModal = (section) => {
        currentEditingSection = section;
        profileModal.classList.add('active');
        
        if (section === 'personal') {
            profileModalTitle.textContent = 'Edit Personal Information';
            personalFields.style.display = 'block';
            academicFields.style.display = 'none';
            editName.value = user.name;
            editPhone.value = user.phone || '';
            editDob.value = user.dob || '';
        } else {
            profileModalTitle.textContent = 'Edit Academic Details';
            personalFields.style.display = 'none';
            academicFields.style.display = 'block';
            editUniversity.value = user.university || '';
            editMajor.value = user.major || '';
            editGpa.value = user.gpa || '';
            editGraduation.value = user.graduation || '';
        }
    };

    if (editPersonalBtn) editPersonalBtn.addEventListener('click', () => openModal('personal'));
    if (editAcademicBtn) editAcademicBtn.addEventListener('click', () => openModal('academic'));

    if (closeProfileModal) {
        closeProfileModal.addEventListener('click', () => {
            profileModal.classList.remove('active');
        });
    }

    // Form Submission
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Update user object properties
        if (currentEditingSection === 'personal') {
            user.name = editName.value;
            user.phone = editPhone.value;
            user.dob = editDob.value;
        } else {
            user.university = editUniversity.value;
            user.major = editMajor.value;
            if (editGpa) user.gpa = parseFloat(editGpa.value) || null;
            if (editGraduation) user.graduation = editGraduation.value;
        }

        saveUserData(user);
        initProfile();
        profileModal.classList.remove('active');
        
        // Update header name display if it exists on page
        const headerUserName = document.getElementById('userName');
        if (headerUserName) headerUserName.textContent = user.name;
    });

    // Uploading your fine fine picture... make e sharp! (Image Upload)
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
                
                // Update small navbar icon immediately
                const navbarIcon = document.getElementById('userInitials');
                if (navbarIcon) {
                    navbarIcon.innerHTML = `<img src="${base64Image}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
                    navbarIcon.style.background = 'transparent';
                }

                // Update sidebar icon immediately
                const sidebarIcon = document.getElementById('sidebarProfileIcon');
                if (sidebarIcon) {
                    sidebarIcon.innerHTML = `<img src="${base64Image}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
                }
                
                saveUserData(user);
            };
            reader.readAsDataURL(file);
        }
    });

    // Keep the changes safe for browser memory (Save helper)
    const saveUserData = (updatedUser) => {
        // 1. Update current session user
        localStorage.setItem('scholarTrackUser', JSON.stringify(updatedUser));
        ScholarTrack.currentUser = updatedUser;

        // 2. Update in user list if exists
        const users = JSON.parse(localStorage.getItem('st_users')) || [];
        const index = users.findIndex(u => u.email === updatedUser.email);
        if (index !== -1) {
            users[index] = updatedUser;
            localStorage.setItem('st_users', JSON.stringify(users));
        }
    };
});
