<template>
  <nav class="sidebar glassy d-flex flex-column shadow-lg">
    <router-link class="navbar-brand text-white fw-bold mb-4 ps-3 d-flex align-items-center gap-2" to="/">
      BinhThi_Blog
    </router-link>

    <div v-if="isLoggedIn" class="text-center mb-3">
      <div class="avatar-wrapper mx-auto mb-2">
        <img :src="avatar" alt="Avatar" class="avatar shadow" />
      </div>
      <div class="username-badge mt-2">{{ username }}</div>
    </div>

    <ul class="nav flex-column px-3">
      <li class="nav-item">
        <router-link class="nav-link" to="/">Trang chủ</router-link>
      </li>
      <li class="nav-item" v-if="role === 'admin'">
        <router-link class="nav-link" to="/statistic">Thống kê</router-link>
      </li>
      <li class="nav-item" v-if="isLoggedIn">
        <router-link class="nav-link" to="/about">Về chúng tôi</router-link>
      </li>
      <li class="nav-item" v-if="!isLoggedIn">
        <router-link class="nav-link" to="/login">Đăng nhập</router-link>
      </li>
      <li class="nav-item" v-if="!isLoggedIn">
        <router-link class="nav-link" to="/register">Đăng ký</router-link>
      </li>
      <li class="nav-item" v-if="isLoggedIn">
        <router-link class="nav-link" to="/profile">Trang cá nhân</router-link>
      </li>
      <li class="nav-item" v-if="isLoggedIn">
        <router-link class="nav-link" to="/post">Bài đăng</router-link>
      </li>
      <li class="nav-item" v-if="isLoggedIn && role === 'admin'">
        <router-link class="nav-link" to="/Manager">Quản lí người dùng</router-link>
      </li>
    </ul> 

    <div class="mt-auto px-3 w-100">
      <div class="dropdown mb-2">
        <button class="btn btn-glass btn-sm w-100 dropdown-toggle text-start" type="button" data-bs-toggle="dropdown">
          🌐 {{ currentLanguage }}
        </button>
        <ul class="dropdown-menu w-100">
          <li><button class="dropdown-item" @click="setLanguage('Tiếng Việt')">🇻🇳 Tiếng Việt</button></li>
          <li><button class="dropdown-item" @click="setLanguage('English')">🇺🇸 English</button></li>
        </ul>
      </div>
      <button v-if="isLoggedIn" class="btn btn-outline-danger btn-sm w-100 text-start logout-btn" @click="logout">
        🚪 Đăng xuất
      </button>
    </div>

    <footer class="text-white mt-3 mb-2 small ps-3 opacity-75">
      © 2025 BlogVue
    </footer>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const isLoggedIn = computed(() => !!localStorage.getItem('token'))
const username = ref(localStorage.getItem('username') || 'Người dùng')
const avatar = ref('')
const currentLanguage = ref(localStorage.getItem('language') || 'Tiếng Việt')
const role = localStorage.getItem('role') || 'user';

const setLanguage = (lang) => {
  currentLanguage.value = lang
  localStorage.setItem('language', lang)
}

const loadAvatar = () => {
  const usernameKey = localStorage.getItem('username') || 'guest'
  avatar.value = localStorage.getItem(`avatar_${usernameKey}`) || '/src/assets/images/default-image.jpg'
}

onMounted(() => {
  loadAvatar()
  window.addEventListener('avatar-updated', loadAvatar)
})

const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('username')
  localStorage.removeItem('role')
  localStorage.removeItem('email')
  location.reload()
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lora&display=swap');

.sidebar {
  width: 270px;
  min-height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  display: flex;
  flex-direction: column;
  font-family: 'Lora', serif;
  z-index: 1000;
  border-radius: 20px;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.18);
  padding-top: 24px;
  padding-bottom: 16px;
  margin: 30px 0 0 5px;
}

.glassy {
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border: 1.5px solid rgba(255, 255, 255, 0.25);
}

.brand-logo {
  width: 38px;
  height: 38px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(60, 91, 227, 0.15);
  background: #fff;
}

.avatar-wrapper {
  width: 90px;
  height: 90px;
  overflow: hidden;
  border-radius: 50%;
  border: 3px solid #fff;
  background: linear-gradient(135deg, #7d5ce9 0%, #3c5be3 100%);
  box-shadow: 0 4px 16px rgba(60, 91, 227, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar {
  width: 84px;
  height: 84px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #fff;
  background: #f8f9fa;
}

.username-badge {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  padding: 7px 18px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 1rem;
  color: #fff;
  box-shadow: 0 2px 8px rgba(60, 91, 227, 0.10);
  letter-spacing: 0.5px;
}

.nav-link {
  color: #3c5be3;
  padding: 12px 18px;
  border-radius: 14px;
  font-weight: 500;
  font-size: 1.08rem;
  transition: all 0.2s cubic-bezier(.4,2,.6,1);
  text-align: left;
  margin-bottom: 4px;
  background: rgba(255,255,255,0.7);
}

.nav-link:hover, .nav-link.router-link-active {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: #fff;
  box-shadow: 0 2px 8px rgba(60, 91, 227, 0.10);
}

.btn-glass {
  background: rgba(255,255,255,0.7);
  color: #3c5be3;
  border: none;
  border-radius: 12px;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(60, 91, 227, 0.10);
  transition: background 0.2s;
}

.btn-glass:hover, .btn-glass:focus {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: #fff;
}

.logout-btn {
  border-radius: 12px;
  font-weight: 500;
  margin-top: 4px;
  background: rgba(255,255,255,0.7);
  color: #e74c3c;
  border: 1.5px solid #e74c3c;
  transition: background 0.2s, color 0.2s;
}

.logout-btn:hover {
  background: #e74c3c;
  color: #fff;
}

footer {
  font-family: 'Lora', serif;
  font-size: 0.95rem;
  text-align: left;
  opacity: 0.85;
}
</style>