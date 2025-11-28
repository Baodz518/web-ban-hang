<template>
  <div class="post-outer">
    <div class="post-container">
      <!-- Form thêm bài viết -->
      <div v-if="isLoggedIn" class="post-add-form mb-4">
        <h4 class="mb-3 text-success">📝 Thêm bài viết mới</h4>
        <input class="form-control mb-2" v-model="title" placeholder="Tiêu đề" />
        <textarea class="form-control mb-2" v-model="content" rows="4" placeholder="Nội dung"></textarea>
        <select class="form-select mb-2" v-model="selectedTag">
          <option disabled value="">Chọn danh mục</option>
          <option>Công Nghệ</option>
          <option>Đời Sống</option>
          <option>Du Lịch</option>
          <option>Ẩm Thực</option>
        </select>
        <div class="mb-2">
          <label class="btn btn-outline-secondary me-2">
            📷 Ảnh
            <input type="file" hidden @change="handleImageUpload" accept="image/*" />
          </label>
          <label class="btn btn-outline-secondary">
            🎥 Video
            <input type="file" hidden @change="handleVideoUpload" accept="video/*" />
          </label>
        </div>
        <div class="mb-2">
          <img v-if="imageUrl" :src="imageUrl" class="img-fluid rounded" style="max-height: 180px;" />
          <video v-else-if="videoUrl" :src="videoUrl" class="w-100" controls style="max-height: 180px;"></video>
        </div>
        <button class="btn btn-success" @click="addPost">Đăng bài</button>
      </div>
      <div v-else class="text-muted">Vui lòng đăng nhập để đăng bài viết.</div>

      <!-- Danh sách bài đăng của user -->
      <div class="post-list-section mt-4">
        <h3 class="post-list-title mb-4">
          <i class="bi bi-file-text"></i>
          Bài đăng của tôi ({{ userPosts.length }})
        </h3>
        <div v-if="userPosts.length > 0" class="posts-grid">
          <div v-for="post in userPosts" :key="post.id" class="post-card">
            <div class="post-media">
              <img v-if="post.imageUrl" :src="post.imageUrl" class="post-image" alt="Post image" />
              <video v-else-if="post.videoUrl" :src="post.videoUrl" class="post-video" controls></video>
              <img v-else src="../assets/images/default-image.jpg" class="post-image" alt="Ảnh mặc định" />
            </div>
            <div class="post-content">
              <h4 class="post-title">{{ post.title }}</h4>
              <p class="post-excerpt">{{ truncateText(post.content, 100) }}</p>
              <div class="post-meta">
                <span class="post-tag">{{ post.tag }}</span>
                <span class="post-date">{{ formatDate(post.createdAt || post.id) }}</span>
              </div>
              <div class="post-stats">
                <span class="stat-item">
                  <i class="bi bi-heart-fill"></i>
                  {{ post.likes || 0 }}
                </span>
                <span class="stat-item">
                  <i class="bi bi-chat"></i>
                  {{ post.comments?.length || 0 }}
                </span>
              </div>
              <div class="mt-2 d-flex gap-2">
                <button class="btn btn-sm btn-outline-secondary" @click="editPost(post)">✏️ Sửa</button>
                <button class="btn btn-sm btn-outline-danger" @click="deletePost(post.id)">🗑️ Xóa</button>
                <router-link :to="`/post/${post.id}`" class="btn btn-sm btn-outline-primary">🔎 Xem chi tiết</router-link>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="no-posts">
          <i class="bi bi-file-earmark-text"></i>
          <p>Bạn chưa có bài đăng nào.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { getAvatar } from '../stores/auth.js'

const title = ref('')
const content = ref('')
const imageUrl = ref('')
const videoUrl = ref('')
const selectedTag = ref('')
const isLoggedIn = !!localStorage.getItem('username')
const username = localStorage.getItem('username') || ''
const userPosts = ref([])

const fetchCommentsForPost = async (postId) => {
  try {
    const res = await axios.get(`http://localhost:3001/comments?postId=${postId}`)
    return res.data
  } catch (err) {
    return []
  }
}

const fetchUserPosts = async () => {
  try {
    const res = await axios.get('http://localhost:3001/posts')
    const allPosts = res.data
    userPosts.value = allPosts.filter(post => post.author === username)
    for (let post of userPosts.value) {
      try {
        const commentsRes = await axios.get(`http://localhost:3001/comments?postId=${post.id}`)
        post.comments = commentsRes.data
      } catch (err) {
        post.comments = []
      }
    }
  } catch (err) {
    userPosts.value = []
  }
}

const handleImageUpload = async (e) => {
  const file = e.target.files[0]
  if (file) {
    imageUrl.value = await uploadFile(file, 'image')
    videoUrl.value = ''
  }
}

const handleVideoUpload = async (e) => {
  const file = e.target.files[0]
  if (file) {
    videoUrl.value = await uploadFile(file, 'video')
    imageUrl.value = ''
  }
}

const uploadFile = async (file, type) => {
  const formData = new FormData()
  formData.append('file', file)
  try {
    const res = await axios.post(`http://localhost:3001/upload/${type}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return res.data.filePath
  } catch (err) {
    return ''
  }
}

const addPost = async () => {
  if (!title.value || !content.value || !selectedTag.value) return alert('Vui lòng nhập đầy đủ thông tin bài viết.')
  try {
    await axios.post('http://localhost:3001/posts', {
      title: title.value,
      content: content.value,
      imageUrl: imageUrl.value,
      videoUrl: videoUrl.value,
      tag: selectedTag.value,
      author: username,
      createdAt: new Date().toISOString()
    })
    title.value = ''
    content.value = ''
    imageUrl.value = ''
    videoUrl.value = ''
    selectedTag.value = ''
    await fetchUserPosts()
  } catch (err) {}
}

const editPost = async (post) => {
  const newTitle = prompt('Tiêu đề mới:', post.title)
  const newContent = prompt('Nội dung mới:', post.content)
  if (newTitle !== null && newContent !== null) {
    try {
      const { createdAt, ...postData } = post
      await axios.put(`http://localhost:3001/posts/${post.id}`, {
        ...postData,
        title: newTitle,
        content: newContent
      })
      await fetchUserPosts()
    } catch (err) {}
  }
}

const deletePost = async (id) => {
  if (confirm('Bạn có chắc muốn xóa bài viết này?')) {
    try {
      await axios.delete(`http://localhost:3001/posts/${id}`, {
        data: { username }
      })
      await fetchUserPosts()
    } catch (err) {}
  }
}

const truncateText = (text, maxLength) => {
  if (!text) return ''
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text
}

const formatDate = (timestamp) => {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  return date.toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

onMounted(fetchUserPosts)
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lora&display=swap');
.post-outer {
  min-height: 100vh;
  background: linear-gradient(120deg, #e0e7ff 0%, #f8fafc 100%);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  border-radius: 15px;
  width: 1100px;
  padding: 20px;
  margin-left: 200px;
}
.post-container {
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}
.post-add-form {
  width: 100%;
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border-radius: 32px;
  box-shadow: 0 8px 32px 0 rgba(60,91,227,0.12);
  overflow: hidden;
  position: relative;
  padding: 32px 32px 24px 32px;
  margin-bottom: 24px;
}
.post-list-section {
  width: 100%;
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border-radius: 32px;
  box-shadow: 0 8px 32px 0 rgba(60,91,227,0.12);
  padding: 32px;
  border: 1px solid rgba(60,91,227,0.1);
}
.post-list-title {
  font-family: 'Lora', serif;
  font-size: 1.5rem;
  font-weight: bold;
  color: #3c5be3;
  margin-bottom: 30px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
  margin-bottom: 20px;
}
.post-card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(60, 91, 227, 0.1);
  transition: all 0.3s ease;
  border: 1px solid rgba(60, 91, 227, 0.1);
}
.post-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(60, 91, 227, 0.2);
}
.post-media {
  height: 180px;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.post-image, .post-video {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.post-content {
  padding: 20px;
}
.post-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
  line-height: 1.3;
}
.post-excerpt {
  font-size: 0.95rem;
  color: #666;
  margin-bottom: 15px;
  line-height: 1.4;
}
.post-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}
.post-tag {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: white;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
}
.post-date {
  color: #888;
  font-size: 0.85rem;
}
.post-stats {
  display: flex;
  gap: 20px;
}
.stat-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #666;
  font-size: 0.9rem;
}
.stat-item i {
  color: #e74c3c;
  font-size: 1rem;
}
.stat-item:last-child i {
  color: #3498db;
}
.no-posts {
  text-align: center;
  padding: 60px 20px;
  color: #666;
}
.no-posts i {
  font-size: 4rem;
  color: #ccc;
  margin-bottom: 20px;
  display: block;
}
.no-posts p {
  font-size: 1.2rem;
  margin-bottom: 25px;
}
@media (max-width: 1200px) {
  .post-container {
    max-width: 1000px;
  }
  .posts-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
}
@media (max-width: 768px) {
  .post-outer {
    padding: 10px;
  }
  .post-container {
    gap: 20px;
  }
  .post-add-form {
    padding: 16px 2vw 12px 2vw;
  }
  .post-list-section {
    padding: 20px;
  }
  .posts-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
