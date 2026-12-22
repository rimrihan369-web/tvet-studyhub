<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const user = ref<any>(null);

watchEffect(() => {
  // Re-check localStorage when route changes
  route.fullPath;
  const saved = localStorage.getItem('user');
  user.value = saved ? JSON.parse(saved) : null;
});

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  user.value = null;
  router.push('/login');
}
</script>

<template>
  <nav class="navbar">
    <RouterLink to="/" class="logo">TVET StudyHub</RouterLink>
    <div class="nav-links">
      <RouterLink to="/">Browse</RouterLink>
      <RouterLink v-if="user" to="/upload">Upload</RouterLink>
      <RouterLink v-if="user?.role === 'admin'" to="/admin">Admin</RouterLink>
      <RouterLink v-if="!user" to="/login">Login</RouterLink>
      <button v-else @click="logout" class="logout-btn">Logout ({{ user.name }})</button>
    </div>
  </nav>

  <main class="container">
    <RouterView />
  </main>
</template>

<style>
* { box-sizing: border-box; font-family: system-ui, sans-serif; }
body { margin: 0; background: #f5f7fb; color: #1e293b; }
.navbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 24px; background: #1d4ed8; color: white;
}
.logo { font-weight: 700; font-size: 1.2rem; color: white; text-decoration: none; }
.nav-links { display: flex; gap: 16px; align-items: center; }
.nav-links a { color: white; text-decoration: none; font-weight: 500; }
.nav-links a.router-link-active { text-decoration: underline; }
.logout-btn {
  background: white; color: #1d4ed8; border: none;
  padding: 6px 12px; border-radius: 6px; cursor: pointer; font-weight: 600;
}
.container { max-width: 960px; margin: 24px auto; padding: 0 16px; }
</style>