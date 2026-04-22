import { defineConfig } from 'vite';
import { resolve } from 'path';

// Oya, make we tell Vite about all our fine fine pages! (Multi-Page Config)
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        index_htm: resolve(__dirname, 'index.htm'),
        login: resolve(__dirname, 'login.html'),
        register: resolve(__dirname, 'Register.html'),
        dashboard: resolve(__dirname, 'dashboard.html'),
        tasks: resolve(__dirname, 'tasks.html'),
        announcements: resolve(__dirname, 'announcements.html'),
        profile: resolve(__dirname, 'profile.html'),
        admin: resolve(__dirname, 'admin.html'),
        admin_scholars: resolve(__dirname, 'admin-scholars.html'),
        admin_tasks: resolve(__dirname, 'admin-tasks.html'),
        admin_announcements: resolve(__dirname, 'admin-announcements.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        terms: resolve(__dirname, 'terms.html'),
        support: resolve(__dirname, 'support.html'),
      },
    },
  },
});
