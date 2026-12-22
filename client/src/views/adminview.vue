<script setup lang="ts">
import { ref, onMounted } from 'vue';
import api from '../api';

const pending = ref<any[]>([]);

async function loadPending() {
  const res = await api.get('/resources/pending');
  pending.value = res.data;
}

async function updateStatus(id: string, status: 'approved' | 'rejected') {
  await api.patch(`/resources/${id}/status`, { status });
  loadPending();
}

onMounted(loadPending);
</script>

<template>
  <div>
    <h1>Admin Approval Queue</h1>
    <p v-if="pending.length === 0">No pending submissions right now!</p>

    <div v-for="item in pending" :key="item._id" class="card">
      <div>
        <h3>{{ item.title }}</h3>
        <p class="meta">{{ item.subject }} · Uploaded by {{ item.uploadedBy?.name }}</p>
        <p>{{ item.description }}</p>
        <a :href="item.fileUrl" target="_blank">Preview File Link</a>
      </div>
      <div class="actions">
        <button @click="updateStatus(item._id, 'approved')" class="approve">Approve</button>
        <button @click="updateStatus(item._id, 'rejected')" class="reject">Reject</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card { background: white; padding: 18px; border-radius: 10px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; gap: 16px; box-shadow: 0 2px 6px rgba(0,0,0,0.06); }
.meta { color: #64748b; font-size: 0.85rem; }
.actions { display: flex; gap: 8px; }
.approve { background: #10b981; color: white; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; font-weight: 600; }
.reject { background: #ef4444; color: white; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; font-weight: 600; }
</style>