<script setup lang="ts">
import { ref, onMounted } from 'vue';
import api from '../api';

interface Resource {
  _id: string;
  title: string;
  subject: string;
  description: string;
  fileUrl: string;
  fileType: string;
  uploadedBy?: { name: string; major: string };
}

const resources = ref<Resource[]>([]);
const search = ref('');
const subject = ref('All');
const loading = ref(false);

async function fetchResources() {
  loading.value = true;
  try {
    const res = await api.get('/resources', {
      params: { search: search.value, subject: subject.value },
    });
    resources.value = res.data;
  } finally {
    loading.value = false;
  }
}

onMounted(fetchResources);
</script>

<template>
  <div>
    <h1>Browse Study Materials</h1>

    <div class="filters">
      <input v-model="search" @keyup.enter="fetchResources" placeholder="Search by title..." />
      <select v-model="subject" @change="fetchResources">
        <option>All</option>
        <option>IT</option>
        <option>Electrical</option>
        <option>Automotive</option>
        <option>Civil</option>
        <option>Hospitality</option>
      </select>
      <button @click="fetchResources" class="btn-primary">Search</button>
    </div>

    <p v-if="loading">Loading...</p>
    <p v-else-if="resources.length === 0">No approved materials found yet.</p>

    <div class="grid">
      <div v-for="item in resources" :key="item._id" class="card">
        <span class="badge">{{ item.subject }} · {{ item.fileType }}</span>
        <h3>{{ item.title }}</h3>
        <p class="desc">{{ item.description || 'No description' }}</p>
        <p class="meta">By {{ item.uploadedBy?.name || 'Student' }}</p>
        <a :href="item.fileUrl" target="_blank" class="download-btn">Open / Download</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filters { display: flex; gap: 10px; margin: 16px 0 24px; flex-wrap: wrap; }
.filters input { flex: 1; min-width: 200px; padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; }
.filters select { padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; }
.btn-primary { padding: 10px 18px; background: #1d4ed8; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.card { background: white; padding: 18px; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.06); display: flex; flex-direction: column; gap: 8px; }
.badge { align-self: flex-start; background: #dbeafe; color: #1d4ed8; font-size: 0.75rem; font-weight: 600; padding: 4px 8px; border-radius: 4px; }
.desc { color: #475569; font-size: 0.9rem; margin: 0; }
.meta { color: #64748b; font-size: 0.8rem; margin: 0; }
.download-btn { margin-top: auto; text-align: center; background: #10b981; color: white; text-decoration: none; padding: 8px; border-radius: 6px; font-weight: 600; }
</style>