import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/homeview.vue';
import LoginView from '../views/loginview.vue';
import UploadView from '../views/uploadview.vue';
import AdminView from '../views/adminview.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/login', component: LoginView },
    { path: '/upload', component: UploadView },
    { path: '/admin', component: AdminView },
  ],
});

export default router;