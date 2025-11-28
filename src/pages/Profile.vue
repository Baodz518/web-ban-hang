<template>
  <div class="profile-outer">
    <div class="profile-container">
      <!-- Main Profile Card -->
      <div class="profile-main-card">
        <!-- Banner with overlay and edit -->
        <div class="profile-banner-wrap">
          <img :src="banner" class="profile-banner-img" alt="Banner" />
          <div class="profile-banner-overlay"></div>
          <template v-if="editMode">
            <label for="bannerInput" class="profile-banner-edit" title="Đổi banner">
              <i class="bi bi-camera"></i>
            </label>
            <input type="file" id="bannerInput" class="d-none" accept="image/*" @change="handleBannerUpload" />
          </template>
        </div>
        
        <!-- Avatar floating -->
        <div class="profile-avatar-float">
          <div class="profile-avatar-img-wrap">
            <img :src="avatar" class="profile-avatar-img" alt="Avatar" />
            <template v-if="editMode">
              <label for="avatarInput" class="profile-avatar-edit" title="Đổi avatar">
                <i class="bi bi-camera"></i>
              </label>
              <input type="file" id="avatarInput" class="d-none" accept="image/*" @change="handleAvatarUpload" />
            </template>
          </div>
        </div>
        
        <!-- Main Info -->
        <div class="profile-main-info">
          <template v-if="editMode">
            <input class="profile-input mb-2" v-model="profile.displayName" placeholder="Tên hiển thị" />
            <input class="profile-input mb-2" v-model="profile.email" placeholder="Email" />
            <input class="profile-input mb-2" v-model="profile.phone" placeholder="Số điện thoại" />
            <input class="profile-input mb-2" v-model="profile.birthday" placeholder="Ngày sinh" />
          </template>
          <template v-else>
            <h2 class="profile-name">{{ profile.displayName }}</h2>
            <div class="profile-email">{{ email }}</div>
            <div class="profile-phone">SĐT: {{ profile.phone }}</div>
            <div class="profile-birthday">Ngày sinh: {{ profile.birthday }}</div>
          </template>
          <button class="profile-edit-main-btn" @click="onEditOrSave">{{ editMode ? 'Lưu' : 'Chỉnh sửa hồ sơ' }}</button>
        </div>
        
        <!-- Social Links -->
        <div class="profile-section">
          <div class="profile-social-row">
            <i class="bi bi-facebook profile-social-icon facebook"></i>
            <input v-model="socialLinks.facebook" class="profile-input" placeholder="Facebook link..." :disabled="!editMode" />
          </div>
          <div class="profile-social-row">
            <i class="bi bi-discord profile-social-icon discord"></i>
            <input v-model="socialLinks.discord" class="profile-input" placeholder="Discord link..." :disabled="!editMode" />
          </div>
          <div class="profile-social-row">
            <i class="bi bi-youtube profile-social-icon youtube"></i>
            <input v-model="socialLinks.youtube" class="profile-input" placeholder="YouTube link..." :disabled="!editMode" />
          </div>
        </div>
      </div>

      <!-- My Posts Section -->
      <div class="profile-posts-section">
        <h3 class="posts-section-title">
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
            </div>
          </div>
        </div>
        
        <div v-else class="no-posts">
          <i class="bi bi-file-earmark-text"></i>
          <p>Bạn chưa có bài đăng nào.</p>
          <router-link to="/post" class="btn btn-primary">Tạo bài đăng đầu tiên</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAvatar, getBanner, saveProfile, loadProfile, saveSocialLinks, loadSocialLinks } from '../stores/auth.js'
import axios from 'axios'

const username = ref(localStorage.getItem('username') || 'guest')
const avatar = ref(getAvatar(username.value))
const banner = ref(getBanner(username.value))
const editMode = ref(false)
const userPosts = ref([])

const profile = ref(loadProfile(username.value))
const socialLinks = ref(loadSocialLinks(username.value))

const email = ref(localStorage.getItem('email') || profile.value.email || '')

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB

// Fetch user posts
const fetchUserPosts = async () => {
  try {
    const res = await axios.get('http://localhost:3001/posts')
    const allPosts = res.data
    userPosts.value = allPosts.filter(post => post.author === username.value)
    
    // Fetch comments for each post
    for (let post of userPosts.value) {
      try {
        const commentsRes = await axios.get(`http://localhost:3001/comments?postId=${post.id}`)
        post.comments = commentsRes.data
      } catch (err) {
        post.comments = []
      }
    }
  } catch (err) {
    console.error('Không thể tải bài đăng:', err)
    userPosts.value = []
  }
}

// Helper functions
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

const handleAvatarUpload = (e) => {
  const file = e.target.files[0]
  if (!file) return
  if (file.size > MAX_IMAGE_SIZE) {
    alert('Ảnh avatar phải nhỏ hơn hoặc bằng 10MB!')
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    avatar.value = reader.result
    localStorage.setItem(`avatar_${username.value}`, reader.result)
    profile.value.avatar = reader.result
    saveProfile(username.value, profile.value)
    window.location.reload()
  }
  reader.readAsDataURL(file)
}

const handleBannerUpload = (e) => {
  const file = e.target.files[0]
  if (!file) return
  if (file.size > MAX_IMAGE_SIZE) {
    alert('Ảnh banner phải nhỏ hơn hoặc bằng 10MB!')
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    banner.value = reader.result
    localStorage.setItem(`banner_${username.value}`, reader.result)
    profile.value.banner = reader.result
    saveProfile(username.value, profile.value)
    window.location.reload()
  }
  reader.readAsDataURL(file)
}

const onEditOrSave = () => {
  if (editMode.value) {
    saveProfile(username.value, profile.value)
    saveSocialLinks(username.value, socialLinks.value)
    localStorage.setItem('email', profile.value.email || '')
    email.value = profile.value.email || ''
  } else {
    profile.value.email = email.value
  }
  editMode.value = !editMode.value
}

onMounted(() => {
  avatar.value = getAvatar(username.value)
  banner.value = getBanner(username.value)
  profile.value = loadProfile(username.value)
  socialLinks.value = loadSocialLinks(username.value)
  fetchUserPosts()
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lora&display=swap');
.profile-outer {
  min-height: 100vh;
  background: linear-gradient(120deg, #e0e7ff 0%, #f8fafc 100%);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  margin-left: 200px;
  border-radius: 15px;
  width: 1100px;
  padding: 20px;
}
.profile-container {
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}
.profile-main-card {
  width: 100%;
  max-width: 600px;
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border-radius: 32px;
  box-shadow: 0 8px 32px 0 rgba(60,91,227,0.12);
  overflow: hidden;
  position: relative;
  padding: 32px 0 32px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
}
.profile-banner-wrap {
  position: relative;
  height: 220px;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 15px;
}
.profile-banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.85) contrast(1.08);
}
.profile-banner-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(90deg, rgba(125,92,233,0.18) 0%, rgba(60,91,227,0.18) 100%);
  z-index: 1;
}
.profile-banner-edit {
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 2;
  background: rgba(60,91,227,0.7);
  color: #fff;
  border-radius: 50%;
  padding: 10px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.2s;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
}
.profile-banner-edit:hover {
  background: #3c5be3;
}
.profile-avatar-float {
  display: flex;
  justify-content: center;
  margin-top: -80px;
  margin-bottom: 8px;
  z-index: 3;
  position: relative;
}
.profile-avatar-img-wrap {
  position: relative;
  width: 160px;
  height: 160px;
  background: linear-gradient(135deg, #7d5ce9 0%, #3c5be3 100%);
  border-radius: 50%;
  box-shadow: 0 4px 16px rgba(60,91,227,0.18);
  display: flex;
  align-items: center;
  justify-content: center;
}
.profile-avatar-img {
  width: 148px;
  height: 148px;
  object-fit: cover;
  border-radius: 50%;
  border: 5px solid #fff;
  background: #f8f9fa;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
}
.profile-avatar-edit {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: #fff;
  color: #3c5be3;
  border-radius: 50%;
  padding: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
  transition: background 0.2s, color 0.2s;
}
.profile-avatar-edit:hover {
  background: #3c5be3;
  color: #fff;
}
.profile-main-info {
  text-align: center;
  margin-top: 8px;
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 32px;
}
.profile-name {
  font-family: 'Lora', serif;
  font-size: 2.2rem;
  font-weight: bold;
  color: #3c5be3;
  margin-bottom: 2px;
}
.profile-email {
  color: #6c757d;
  font-size: 1.1rem;
  margin-bottom: 8px;
}
.profile-phone, .profile-birthday {
  color: #666;
  font-size: 1rem;
  margin-bottom: 4px;
}
.profile-edit-main-btn {
  border-radius: 16px;
  font-weight: 500;
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: #fff;
  border: none;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
  padding: 10px 28px;
  font-size: 1rem;
  transition: all 0.3s ease;
  margin-top: 15px;
}
.profile-edit-main-btn:hover {
  background: #3c5be3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(60,91,227,0.15);
}
.profile-section {
  padding: 0 32px;
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.profile-social-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
  width: 100%;
  max-width: 400px;
}
.profile-social-icon {
  font-size: 1.5rem;
  opacity: 0.85;
}
.profile-social-icon.facebook { color: #1877f3; }
.profile-social-icon.discord { color: #5865f2; }
.profile-social-icon.youtube { color: #ff0000; }
.profile-input {
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
  display: block;
  text-align: center;
  border-radius: 12px;
  border: 1px solid rgba(60,91,227,0.2);
  padding: 8px 12px;
  transition: border-color 0.3s ease;
}
.profile-input:focus {
  outline: none;
  border-color: #3c5be3;
  box-shadow: 0 0 0 3px rgba(60,91,227,0.1);
}

/* Posts Section Styles */
.profile-posts-section {
  width: 100%;
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border-radius: 32px;
  box-shadow: 0 8px 32px 0 rgba(60,91,227,0.12);
  padding: 32px;
  border: 1px solid rgba(60,91,227,0.1);
}
.posts-section-title {
  font-family: 'Lora', serif;
  font-size: 1.8rem;
  font-weight: bold;
  color: #3c5be3;
  margin-bottom: 30px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.posts-section-title i {
  font-size: 1.5rem;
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
.no-posts .btn {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  border: none;
  border-radius: 12px;
  padding: 12px 28px;
  font-weight: 500;
  transition: all 0.3s ease;
}
.no-posts .btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(60, 91, 227, 0.2);
}
@media (max-width: 1200px) {
  .profile-container {
    max-width: 1000px;
  }
  .posts-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
}
@media (max-width: 768px) {
  .profile-outer {
    padding: 10px;
  }
  .profile-container {
    gap: 20px;
  }
  .profile-main-card {
    max-width: 98vw;
    padding-bottom: 16px;
  }
  .profile-posts-section {
    padding: 20px;
  }
  .posts-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .profile-banner-wrap {
    height: 160px;
  }
  .profile-avatar-img-wrap {
    width: 120px;
    height: 120px;
  }
  .profile-avatar-img {
    width: 110px;
    height: 110px;
  }
  .profile-name {
    font-size: 1.8rem;
  }
  .posts-section-title {
    font-size: 1.5rem;
  }
}
</style> 