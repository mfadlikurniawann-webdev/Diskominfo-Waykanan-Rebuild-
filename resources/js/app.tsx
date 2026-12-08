import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import AdminLayout from './layouts/AdminLayout';
import PublicLayout from './layouts/PublicLayout';

void createInertiaApp({
    serverHead: true,
    layout: (name) => {
        if (name === 'Admin/Login') return null;
        return name.startsWith('Admin/') ? AdminLayout : PublicLayout;
    },
    progress: {
        color: '#b9820c',
        delay: 200,
    },
});
