<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';

const router = useRouter();
const isRegister = ref(false);
const name = ref('');
const email = ref('');
const password = ref('');
const major = ref('IT');
const error = ref('');

async function handleSubmit() {
  error.value = '';
  try {
    if (isRegister.value) {
      await api.post('/auth/register', {
        name: name.value,
        email: email.value,
        password: password.value,
        major: major.value,
      });
      isRegister.value = false;
      alert('Account created! Now please log in.');
    } else {
      const res = await api.post('/auth/login', {
        email: email.value,
        password: password.value,
      });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      router.push('/');
    }
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Something went wrong';
  }
}
</script>

<template>
  <div class="card auth-card">
    <h2>{{ isRegister ? 'Create Account' : 'Login' }}</h2>
    <p v-if="error" class="error">{{ error }}</p>

    <form @submit.prevent="handleSubmit">
      <div v-if="isRegister" class="field">
        <label>Full Name</label>
        <input v-model="name" required placeholder="Sok Dara" />
      </div>

      <div class="field">
        <label>Email</label>
        <input v-model="email" type="email" required placeholder="dara@tvet.edu.kh" />
      </div>

      <div class="field">
        <label>Password</label>
        <input v-model="password" type="password" required placeholder="••••••" />
      </div>

      <div v-if="isRegister" class="field">
        <label>Major</label>
        <select v-model="major">
          <option>IT</option>
          <option>Electrical</option>
          <option>Automotive</option>
          <option>Civil</option>
          <option>Hospitality</option>
        </select>
      </div>

      <button type="submit" class="btn-primary">
        {{ isRegister ? 'Register' : 'Login' }}
      </button>
    </form>

    <p class="toggle">
      {{ isRegister ? 'Already have an account?' : "Don't have an account?" }}
      <a href="#" @click.prevent="isRegister = !isRegister">
        {{ isRegister ? 'Login' : 'Register' }}
      </a>
    </p>
  </div>
</template>

<style scoped>
.auth-card { max-width: 400px; margin: 40px auto; background: white; padding: 24px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
.field { margin-bottom: 14px; display: flex; flex-direction: column; gap: 6px; }
input, select { padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; }
.btn-primary { width: 100%; padding: 10px; background: #1d4ed8; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; }
.error { color: #dc2626; font-size: 0.9rem; }
.toggle { text-align: center; margin-top: 14px; font-size: 0.9rem; }
</style>