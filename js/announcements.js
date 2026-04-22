// Hear of the newest gist? Announcements logic dey here!
document.addEventListener('DOMContentLoaded', () => {
    const announcementsList = document.getElementById('announcementsList');
    const announcementsFullList = document.getElementById('announcementsFullList');
    
    // The window wey dey show the full story (Modal Elements)
    const modal = document.getElementById('announcementModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMeta = document.getElementById('modalMeta');
    const modalContent = document.getElementById('modalContent');
    const closeModal = document.getElementById('closeModal');

    const openAnnouncement = (id) => {
        const ann = ScholarTrack.announcements.find(a => a.id === id);
        if (ann && modal) {
            modalTitle.textContent = ann.title;
            modalMeta.textContent = `Posted on ${ann.date} by ${ann.author}`;
            modalContent.textContent = ann.content;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Prevents scroll
        }
    };

    window.openAnnouncement = openAnnouncement;

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    if (announcementsList) {
        // Oya, this one loads the brief gist for the dashboard
        announcementsList.innerHTML = ScholarTrack.announcements.map(ann => `
            <div onclick="openAnnouncement(${ann.id})" style="padding: 1rem; border-bottom: 1px solid var(--border); cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='var(--bg-main)'" onmouseout="this.style.background='transparent'">
                <h4 style="font-weight: 600; font-size: 0.875rem;">${ann.title}</h4>
                <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">${ann.date}</p>
            </div>
        `).join('');
    }

    if (announcementsFullList) {
        // Load the full newspaper on the announcements page
        announcementsFullList.innerHTML = ScholarTrack.announcements.map(ann => `
            <article class="card" style="cursor: pointer;" onclick="openAnnouncement(${ann.id})">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                    <div>
                        <h3 style="font-size: 1.25rem; font-weight: 700;">${ann.title}</h3>
                        <p style="font-size: 0.875rem; color: var(--text-muted); margin-top: 0.25rem;">Posted on ${ann.date} by ${ann.author}</p>
                    </div>
                </div>
                <p style="color: var(--text-main); line-height: 1.6; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${ann.content}</p>
                <button onclick="event.stopPropagation(); openAnnouncement(${ann.id})" style="margin-top: 1.5rem; color: var(--primary); font-weight: 600; background: none; font-size: 0.875rem;">Read more →</button>
            </article>
        `).join('');
    }
});
