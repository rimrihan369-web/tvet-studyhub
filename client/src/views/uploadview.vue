<script setup lang="ts">
import { ref, onMounted } from 'vue';
import api from '../api';

const title = ref('');
const subject = ref('IT');
const description = ref('');
const fileUrl = ref('');
const fileType = ref('PDF');
const myUploads = ref<any[]>([]);
const message = ref('');

async function loadMyUploads() {
  const res = await api.get('/resources/my');
  myUploads.value = res.data;
}

async function handleUpload() {
  message.value = '';
  await api.post('/resources', {
    title: title.value,
    subject: subject.value,
    description: description.value,
    fileUrl: fileUrl.value,
    fileType: fileType.value,
  });
  title.value = '';
  description.value = '';
  fileUrl.value = '';
  message.value = 'Submitted! Waiting for admin approval.';
  loadMyUploads();
}

onMounted(loadMyUploads);
</script>

<template>
  <div class="upload-layout">
    <div class="card">
      <h2>Upload Study Material</h2>
      <p v-if="message" class="success">{{ message }}</p>

      <form @submit.prevent="handleUpload">
        <div class="field">
          <label>Title</label>
          <input v-model="title" required placeholder="e.g. HTML & CSS Basics Notes" />
        </div>
        <div class="field">
          <label>Subject / Major</label>
          <select v-model="subject">
            <option>IT</option>
            <option>Electrical</option>
            <option>Automotive</option>
            <option>Civil</option>
            <option>Hospitality</option>
          </select>
        </div>
        <div class="field">
          <label>File Type</label>
          <select v-model="fileType">
            <option>PDF</option>
            <option>Slides</option>
            <option>Image</option>
            <option>Document</option>
          </select>
        </div>
        <div class="field">
          <label>File URL (temporary link for testing)</label>
          <input v-model="fileUrl" type="url" required placeholder="https://example.com/notes.pdf" />
        </div>
        <div class="field">
          <label>Description</label>
          <textarea v-model="description" rows="3" placeholder="Short summary..."></textarea>
        </div>
        <button type="submit" class="btn-primary">Submit for Approval</button>
      </form>
    </div>

    <div class="card">
      <h2>My Uploads</h2>
      <p v-if="myUploads.length === 0">You haven't uploaded anything yet.</p>
      <div v-for="item in myUploads" :key="item._id" class="list-item">
        <div>
          <strong>{{ item.title }}</strong>
          <div class="sub">{{ item.subject }} · {{ item.fileType }}</div>
        </div>
        <span :class="['status', item.status]">{{ item.status }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.upload-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
@media (max-width: 700px) { .upload-layout { grid-template-columns: 1fr; } }
.card { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.06); }
.field { margin-bottom: 12px; display: flex; flex-direction: column; gap: 4px; }
input, select, textarea { padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }
.btn-primary { width: 100%; padding: 10px; background: #1d4ed8; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; }
.success { color: #059669; font-weight: 600; }
.list-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
.sub { font-size: 0.8rem; color: #64748b; }
.status { padding: 4px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
.status.pending { background: #fef3c7; color: #b45309; }
.status.approved { background: #d1fae5; color: #047857; }
.status.rejected { background: #fee2e2; color: #b91c1c; }
</style>