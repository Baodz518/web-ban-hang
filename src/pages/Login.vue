<template>
  <div class="auth-outer">
    <!-- Slideshow -->
    <div id="login-slideshow" class="carousel slide banner-glass rounded-4 shadow-lg mb-4" data-bs-ride="carousel" data-bs-interval="3000">
      <div class="carousel-inner carousel-fixed rounded-4">
        <div class="carousel-item active">
          <img src="../assets/images/Banner3.png" class="d-block w-100 banner-img" alt="Slide 1" />
        </div>
        <div class="carousel-item">
          <img src="../assets/images/Banner4.png" class="d-block w-100 banner-img" alt="Slide 2" />
        </div>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#login-slideshow" data-bs-slide="prev">
        <span class="carousel-control-prev-icon"></span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#login-slideshow" data-bs-slide="next">
        <span class="carousel-control-next-icon"></span>
      </button>
    </div>
    <!-- Form đăng nhập -->
    <div class="auth-form-col">
      <h2 class="auth-title text-primary mb-4">🔐 Đăng Nhập</h2>
      <form @submit.prevent="login" class="mb-3">
        <div class="mb-3">
          <label for="loginUsername" class="form-label">Tên người dùng</label>
          <input type="text" class="form-control" id="loginUsername" v-model="username" required />
        </div>
        <div class="mb-3">
          <label for="loginPassword" class="form-label">Mật khẩu</label>
          <input type="password" class="form-control" id="loginPassword" v-model="password" required />
        </div>
        <button type="submit" class="btn btn-primary w-100 mb-3">Đăng Nhập</button>
      </form>
      <div class="text-center mb-3 line-separator">
        <span class="separator-text">- HOẶC -</span>
      </div>
      <button class="btn btn-google w-100 mb-2">
        <i class="fab fa-google me-2"></i> Đăng nhập với Google
      </button>
      <button class="btn btn-facebook w-100">
        <i class="fab fa-facebook-f me-2"></i> Đăng nhập với Facebook
      </button>
      <p class="text-center mt-3">
        Chưa có tài khoản?
        <router-link to="/register" class="text-decoration-none fw-bold">Đăng Ký ngay</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const username = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  if (!username.value || !password.value) {
    alert('Vui lòng nhập đầy đủ thông tin!')
    return
  }

  try {
    let res;
    // Nếu nhập có ký tự @ thì coi là email
    if (username.value.includes('@')) {
      res = await axios.get(`http://localhost:3001/users`)
      const user = res.data.find(u => u.email === username.value && u.password === password.value)
      if (user) {
        localStorage.setItem('token', 'dummy-token')
        localStorage.setItem('username', user.username)
        localStorage.setItem('avatar_username', user.avatar || '/images/default-avatar.png');
        localStorage.setItem('role', user.role || 'user');
        localStorage.setItem('email', user.email || '');
        alert('Đăng nhập thành công!')
        router.push('/')
        window.dispatchEvent(new Event('avatar-updated'));
        setTimeout(() => {
          location.reload();
        }, 200);
      } else {
        alert('Email hoặc mật khẩu không chính xác!')
      }
    } else {
      res = await axios.get(`http://localhost:3001/users?username=${username.value}`)
      const user = res.data.find(u => u.password === password.value)
      if (user) {
        localStorage.setItem('token', 'dummy-token')
        localStorage.setItem('username', user.username)
        localStorage.setItem('avatar_username', user.avatar || '/images/default-avatar.png');
        localStorage.setItem('role', user.role || 'user');
        localStorage.setItem('email', user.email || '');
        alert('Đăng nhập thành công!')
        router.push('/')
        window.dispatchEvent(new Event('avatar-updated'));
        setTimeout(() => {
          location.reload();
        }, 200);
      } else {
        alert('Tên người dùng hoặc mật khẩu không chính xác!')
      }
    }
  } catch (err) {
    console.error('Lỗi đăng nhập:', err)
    alert('Đã xảy ra lỗi khi đăng nhập. Vui lòng thử lại sau.')
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lora&display=swap');
.auth-outer {
  min-height: 100vh;
  width:1200px;
  margin-left: 145px;
  border-radius: 15px;
  background: linear-gradient(120deg, #e0e7ff 0%, #f8fafc 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  font-family: 'Lora', serif;
  padding: 32px 0;
}
.banner-glass,
.carousel-fixed {
  min-height: 320px;
  max-height: 340px;
  height: 320px;
  overflow: hidden;
  width: 1100px;
  margin-bottom: 0;
}
.banner-img {
  min-height: 320px;
  max-height: 340px;
  height: 320px;
  object-fit: cover;
  width: 100%;
}
.auth-form-col {
  width: 100%;
  max-width: 620px;
  margin: 0 auto;
  background: rgba(255,255,255,0.85);
  border-radius: 24px;
  box-shadow: 0 8px 32px 0 rgba(60,91,227,0.10);
  padding: 40px 32px 32px 32px;
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.auth-title {
  font-family: 'Lora', serif;
  font-size: 2rem;
  font-weight: bold;
  color: #3c5be3;
  margin-bottom: 2px;
  text-align: center;
}
.form-label {
  font-weight: 500;
  color: #3c5be3;
}
.btn-primary {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  border: none;
  font-weight: 600;
  transition: all 0.3s;
}
.btn-primary:hover {
  background: #3c5be3;
  transform: translateY(-2px);
}
.btn-google {
  margin-top: 20px;
  background-color: #fff;
  color: #dc3545;
  border: 1.5px solid #dc3545;
  font-weight: 600;
  transition: all 0.3s;
}
.btn-google:hover {
  background-color: #dc3545;
  color: #fff;
  transform: translateY(-2px);
}
.btn-facebook {
  background-color: #fff;
  color: #0d6efd;
  border: 1.5px solid #0d6efd;
  font-weight: 600;
  transition: all 0.3s;
}
.btn-facebook:hover {
  background-color: #0d6efd;
  color: #fff;
  transform: translateY(-2px);
}
.line-separator {
  position: relative;
  height: 1px;
  background-color: #ccc;
  margin-bottom: 20px;
}
.separator-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #fff;
  padding: 0 10px;
  color: #666;
  font-size: 0.9rem;
}
@media (max-width: 900px) {
  .banner-glass, .carousel-fixed {
    width: 98vw;
    min-height: 180px;
    max-height: 220px;
    height: 180px;
  }
  .banner-img {
    min-height: 180px;
    max-height: 220px;
    height: 180px;
  }
  .auth-form-col {
    max-width: 98vw;
    padding: 24px 4vw 18px 4vw;
  }
}
@media (max-width: 600px) {
  .auth-form-col {
    padding: 12px 2vw 8px 2vw;
  }
  .banner-glass, .carousel-fixed {
    min-height: 120px;
    max-height: 140px;
    height: 120px;
  }
  .banner-img {
    min-height: 120px;
    max-height: 140px;
    height: 120px;
  }
  .auth-title {
    font-size: 1.3rem;
  }
}
</style>