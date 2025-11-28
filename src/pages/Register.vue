<template>
  <div class="auth-outer">
    <!-- Slideshow -->
    <div id="register-slideshow" class="carousel slide banner-glass rounded-4 shadow-lg mb-4" data-bs-ride="carousel" data-bs-interval="3000">
      <div class="carousel-inner carousel-fixed rounded-4">
        <div class="carousel-item active">
          <img src="../assets/images/Banner3.png" class="d-block w-100 banner-img" alt="Slide 1" />
        </div>
        <div class="carousel-item">
          <img src="../assets/images/Banner4.png" class="d-block w-100 banner-img" alt="Slide 2" />
        </div>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#register-slideshow" data-bs-slide="prev">
        <span class="carousel-control-prev-icon"></span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#register-slideshow" data-bs-slide="next">
        <span class="carousel-control-next-icon"></span>
      </button>
    </div>
    <!-- Form đăng ký -->
    <div class="auth-form-col">
      <h2 class="auth-title text-success mb-4">🧾 Đăng Ký</h2>
      <form @submit.prevent="register" class="mb-3">
        <div class="mb-3">
          <label for="registerUsername" class="form-label">Tên người dùng</label>
          <input type="text" class="form-control" id="registerUsername" v-model="username" required />
        </div>
        <div class="mb-3">
          <label for="registerEmail" class="form-label">Email</label>
          <input type="email" class="form-control" id="registerEmail" v-model="email" required />
        </div>
        <div class="mb-3">
          <label for="registerPhone" class="form-label">Số điện thoại</label>
          <input type="tel" class="form-control" id="registerPhone" v-model="phone" placeholder="0123456789" />
        </div>
        <div class="mb-3">
          <label for="registerBirthday" class="form-label">Ngày sinh</label>
          <input type="date" class="form-control" id="registerBirthday" v-model="birthday" />
        </div>
        <div class="mb-3">
          <label for="registerPassword" class="form-label">Mật khẩu</label>
          <input type="password" class="form-control" id="registerPassword" v-model="password" required />
        </div>
        <div class="mb-3">
          <label for="confirmPassword" class="form-label">Xác nhận mật khẩu</label>
          <input type="password" class="form-control" id="confirmPassword" v-model="confirmPassword" required />
        </div>
        <button type="submit" class="btn btn-success w-100 mb-3">Đăng Ký</button>
      </form>
      <div class="text-center mb-5 line-separator">
        <span class="separator-text">- HOẶC -</span>
      </div>
      <button class="btn btn-google w-100 mb-2">
        <i class="fab fa-google me-2"></i> Đăng ký với Google
      </button>
      <button class="btn btn-facebook w-100">
        <i class="fab fa-facebook-f me-2"></i> Đăng ký với Facebook
      </button>
      <p class="text-center mt-3">
        Đã có tài khoản?
        <router-link to="/login" class="text-decoration-none fw-bold">Đăng nhập ngay</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { saveProfile } from '../stores/auth.js'

const username = ref('')
const email = ref('')
const phone = ref('')
const birthday = ref('')
const password = ref('')
const confirmPassword = ref('') // Thêm biến confirmPassword
const router = useRouter()

const register = async () => { // Đổi tên hàm từ handleRegister thành register cho nhất quán
  if (!username.value || !email.value || !password.value || !confirmPassword.value) {
    alert('Vui lòng điền đầy đủ thông tin bắt buộc!')
    return
  }

  if (password.value !== confirmPassword.value) {
    alert('Mật khẩu xác nhận không khớp!')
    return
  }

  try {
    const check = await axios.get(`http://localhost:3001/users?username=${username.value}`)
    if (check.data.length > 0) {
      alert('Tên người dùng đã tồn tại!')
      return
    }

    const newUser = await axios.post('http://localhost:3001/users', { // Sử dụng cổng 3001 theo các file khác của bạn
      username: username.value,
      email: email.value,
      phone: phone.value,
      birthday: birthday.value,
      password: password.value,
      avatar: '/images/default-avatar.png' // Thêm avatar mặc định khi đăng ký
    })

    // Lưu thông tin profile vào localStorage
    const profileData = {
      displayName: username.value,
      email: email.value,
      phone: phone.value,
      birthday: birthday.value
    }
    saveProfile(username.value, profileData)

    alert('Đăng ký thành công! Vui lòng đăng nhập.')
    router.push('/login')
  } catch (err) { // Đổi tên biến lỗi thành err cho nhất quán
    console.error('Lỗi đăng ký:', err)
    alert('Đã xảy ra lỗi khi đăng ký. Vui lòng thử lại sau.')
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
  color: #28a745;
  margin-bottom: 2px;
  text-align: center;
}
.form-label {
  font-weight: 500;
  color: #1e90ff;
}
.btn-success {
  background: linear-gradient(90deg, #28a745 0%, #1e90ff 100%);
  border: none;
  font-weight: 600;
  transition: all 0.3s;
}
.btn-success:hover {
  background: #1e90ff;
  color: #fff;
  transform: translateY(-2px);
}
.btn-google {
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
  margin-top: 20px;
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