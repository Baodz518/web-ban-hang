<template>
  <div class="about-container">
    <!-- Hero Section với Glassmorphism -->
    <div class="hero-section">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <div class="hero-card glass-card">
          <h1 class="hero-title">BlogVue</h1>
          <p class="hero-subtitle">Nơi chia sẻ những câu chuyện, ý tưởng và kiến thức đa dạng</p>
          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-number">20</span>
              <span class="stat-label">Bài viết</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">6</span>
              <span class="stat-label">Thành viên</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">20</span>
              <span class="stat-label">Chủ đề</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mission & Vision Section -->
    <div class="mission-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Sứ mệnh & Tầm nhìn</h2>
          <p class="section-subtitle">Chúng tôi cam kết xây dựng một cộng đồng chia sẻ kiến thức sôi động</p>
        </div>
        
        <div class="row g-4">
          <div class="col-lg-6">
            <div class="mission-card glass-card">
              <div class="card-icon">
                <i class="fas fa-bullseye"></i>
              </div>
              <h3>Sứ mệnh</h3>
              <p>Tạo ra một không gian thân thiện và cởi mở, khuyến khích mọi người chia sẻ kiến thức, kinh nghiệm và quan điểm cá nhân. Chúng tôi cam kết xây dựng một cộng đồng nơi mọi ý tưởng đều được tôn trọng.</p>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="mission-card glass-card">
              <div class="card-icon">
                <i class="fas fa-eye"></i>
              </div>
              <h3>Tầm nhìn</h3>
              <p>Trở thành điểm đến hàng đầu cho những người yêu thích viết và đọc blog, một nơi mà thông tin chất lượng được lan tỏa rộng rãi. Thúc đẩy sự tương tác, truyền cảm hứng và giúp mọi người tìm thấy niềm vui trong việc chia sẻ.</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <div class="features-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Tại sao chọn BlogVue?</h2>
          <p class="section-subtitle">Những điểm nổi bật làm nên sự khác biệt</p>
        </div>
        
        <div class="row g-4">
          <div class="col-md-4">
            <div class="feature-card glass-card">
              <div class="feature-icon">
                <i class="fas fa-users"></i>
              </div>
              <h4>Cộng đồng sôi động</h4>
              <p>Tham gia cộng đồng chia sẻ kiến thức với hàng trăm thành viên tích cực</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="feature-card glass-card">
              <div class="feature-icon">
                <i class="fas fa-shield-alt"></i>
              </div>
              <h4>An toàn & Bảo mật</h4>
              <p>Hệ thống bảo mật cao cấp, đảm bảo thông tin cá nhân của bạn luôn được bảo vệ</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="feature-card glass-card">
              <div class="feature-icon">
                <i class="fas fa-mobile-alt"></i>
              </div>
              <h4>Responsive Design</h4>
              <p>Giao diện tối ưu cho mọi thiết bị, từ desktop đến mobile</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Team Section -->
    <div class="team-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Đội ngũ phát triển</h2>
          <p class="section-subtitle">Những con người đứng sau BlogVue</p>
        </div>
        
        <div class="row g-4">
          <div class="col-lg-4 col-md-6" v-for="member in teamMembers" :key="member.id">
            <div class="team-card glass-card">
              <div class="member-avatar">
                <img :src="member.avatar" :alt="member.name">
                <div class="social-links">
                  <a v-for="social in member.socials" :key="social.platform" 
                     :href="social.link" :title="social.platform">
                    <i :class="social.icon"></i>
                  </a>
                </div>
              </div>
              <div class="member-info">
                <h4>{{ member.name }}</h4>
                <p class="member-role">{{ member.role }}</p>
                <p class="member-description">{{ member.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Section -->
    <div class="contact-section">
      <div class="container">
        <div class="contact-card glass-card">
          <div class="section-header">
            <h2 class="section-title">Liên hệ với chúng tôi</h2>
            <p class="section-subtitle">Chúng tôi luôn sẵn lòng lắng nghe và hỗ trợ bạn</p>
          </div>
          
          <div class="contact-info">
            <div class="contact-item">
              <i class="fas fa-envelope"></i>
              <div>
                <h5>Email</h5>
                <p>support@blogvue.com</p>
              </div>
            </div>
            <div class="contact-item">
              <i class="fas fa-map-marker-alt"></i>
              <div>
                <h5>Địa chỉ</h5>
                <p>FPT Polytechnic Đồng Nai</p>
              </div>
            </div>
            <div class="contact-item">
              <i class="fas fa-phone"></i>
              <div>
                <h5>Điện thoại</h5>
                <p>0251 123 4567</p>
              </div>
            </div>
          </div>
          
          <div class="social-links-main">
            <a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
            <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
            <a href="#" class="social-link"><i class="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const teamMembers = ref([
  {
    id: 1,
    name: 'Nguyễn Gia Bảo',
    role: 'Trưởng dự án',
    description: 'Chịu trách nhiệm quản lý và định hướng phát triển dự án',
    avatar: '/src/assets/images/bao_nhom5.jpg',
    socials: [
      { platform: 'Facebook', icon: 'fab fa-facebook-f', link: '#' },
      { platform: 'LinkedIn', icon: 'fab fa-linkedin-in', link: '#' }
    ]
  },
  {
    id: 2,
    name: 'Ngô Quốc Phương',
    role: 'Frontend Developer',
    description: 'Chuyên gia phát triển giao diện người dùng với Vue.js',
    avatar: '/src/assets/images/phuong_nhom5.jpg',
    socials: [
      { platform: 'Facebook', icon: 'fab fa-facebook-f', link: '#' },
      { platform: 'GitHub', icon: 'fab fa-github', link: '#' }
    ]
  },
  {
    id: 3,
    name: 'Mai Đức Trung',
    role: 'Backend Developer',
    description: 'Phát triển hệ thống backend và API với Node.js',
    avatar: '/src/assets/images/trung_nhom5.jpg',
    socials: [
      { platform: 'Twitter', icon: 'fab fa-twitter', link: '#' },
      { platform: 'LinkedIn', icon: 'fab fa-linkedin-in', link: '#' }
    ]
  },
  {
    id: 4,
    name: 'Châu Quang Thắng',
    role: 'UI/UX Designer',
    description: 'Thiết kế giao diện ',
    avatar: '/src/assets/images/thang_nhom5.jpg',
    socials: [
      { platform: 'Instagram', icon: 'fab fa-instagram', link: '#' },
      { platform: 'Behance', icon: 'fab fa-behance', link: '#' }
    ]
  },
  {
    id: 5,
    name: 'Trần Yến Nhi',
    role: 'Support',
    description: 'Chuyên viên hỗ trợ, tìm kiếm thông tin,làm slide',
    avatar: '/src/assets/images/nhi_nhom5.jpg',
    socials: [
      { platform: 'Facebook', icon: 'fab fa-facebook-f', link: '#' },
      { platform: 'Twitter', icon: 'fab fa-twitter', link: '#' }
    ]
  },
  { 
    id: 6,
    name: 'Huỳnh Thị Thanh Hoàng',
    role: 'Support',
    description: 'Chuyên viên hỗ trợ, tìm kiếm thông tin,làm slide',
    avatar: '/src/assets/images/hoang_nhom5.jpg',
    socials: [
      { platform: 'Instagram', icon: 'fab fa-instagram', link: '#' },
      { platform: 'LinkedIn', icon: 'fab fa-linkedin-in', link: '#' }
    ]
  }
])
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&display=swap');

.about-container {
  width: 1100px;
  margin-left: 195px;
  border-radius: 15px;
  font-family: 'Lora', serif;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
}

/* Hero Section */
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><defs><radialGradient id="a" cx="50%" cy="50%"><stop offset="0%" stop-color="%23ffffff" stop-opacity="0.1"/><stop offset="100%" stop-color="%23ffffff" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="200" r="100" fill="url(%23a)"/><circle cx="800" cy="300" r="150" fill="url(%23a)"/><circle cx="400" cy="700" r="120" fill="url(%23a)"/></svg>');
  background-size: cover;
  opacity: 0.3;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 2rem;
}

.hero-card {
  max-width: 800px;
  margin: 0 auto;
  padding: 3rem;
  text-align: center;
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.hero-subtitle {
  font-size: 1.5rem;
  color: rgba(255,255,255,0.9);
  margin-bottom: 3rem;
  line-height: 1.6;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-top: 2rem;
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: #fff;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
}

.stat-label {
  font-size: 1rem;
  color: rgba(255,255,255,0.8);
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Glass Card Effect */
.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

/* Section Styles */
.mission-section,
.features-section,
.team-section,
.contact-section {
  padding: 5rem 0;
  position: relative;
}

.mission-section {
  background: rgba(255, 255, 255, 0.05);
}

.features-section {
  background: rgba(255, 255, 255, 0.02);
}

.team-section {
  background: rgba(255, 255, 255, 0.05);
}

.contact-section {
  background: rgba(255, 255, 255, 0.02);
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 3rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.section-subtitle {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Mission Cards */
.mission-card {
  padding: 2.5rem;
  height: 100%;
  text-align: center;
}

.card-icon {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  font-size: 2rem;
  color: #fff;
}

.mission-card h3 {
  font-size: 1.8rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 1.5rem;
}

.mission-card p {
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.7;
  font-size: 1.1rem;
}

/* Feature Cards */
.feature-card {
  padding: 2rem;
  text-align: center;
  height: 100%;
}

.feature-icon {
  width: 70px;
  height: 70px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  font-size: 1.8rem;
  color: #fff;
}

.feature-card h4 {
  font-size: 1.4rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 1rem;
}

.feature-card p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
}

/* Team Cards */
.team-card {
  padding: 2rem;
  text-align: center;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.member-avatar {
  position: relative;
  margin-bottom: 1.5rem;
}

.member-avatar img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
}

.team-card:hover .member-avatar img {
  border-color: rgba(255, 255, 255, 0.6);
  transform: scale(1.05);
}

.social-links {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  opacity: 0;
  transition: all 0.3s ease;
}

.team-card:hover .social-links {
  opacity: 1;
  bottom: 10px;
}

.social-links a {
  width: 35px;
  height: 35px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  transition: all 0.3s ease;
}

.social-links a:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
}

.member-info h4 {
  font-size: 1.4rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 0.5rem;
}

.member-role {
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  margin-bottom: 1rem;
}

.member-description {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
  line-height: 1.5;
}

/* Contact Section */
.contact-card {
  padding: 3rem;
  text-align: center;
}

.contact-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  text-align: left;
}

.contact-item i {
  font-size: 1.5rem;
  color: #fff;
  width: 40px;
  text-align: center;
}

.contact-item h5 {
  color: #fff;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.contact-item p {
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.social-links-main {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
}

.social-link {
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

.social-link:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-3px);
  color: #fff;
}

/* Responsive Design */
@media (max-width: 768px) {
  .about-container {
    margin-left: 0;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .hero-stats {
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .contact-info {
    grid-template-columns: 1fr;
  }
  
  .hero-card,
  .mission-card,
  .feature-card,
  .team-card,
  .contact-card {
    padding: 1.5rem;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 1.8rem;
  }
  
  .hero-stats {
    gap: 1rem;
  }
  
  .stat-number {
    font-size: 2rem;
  }
}
</style>