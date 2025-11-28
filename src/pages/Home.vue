<template>
  <div class="container-fluid home-container">
    <div class="row">
      <!-- Slideshow -->
      <div id="slideshow" class="carousel slide banner-glass rounded-4 shadow-lg mb-4" data-bs-ride="carousel">
        <div class="carousel-inner carousel-fixed rounded-4">
          <div class="carousel-item active">
            <img src="../assets/images/Banner3.png" class="d-block w-100 banner-img" alt="Slide 1" />
            <div class="banner-overlay rounded-4"></div>
          </div>
          <div class="carousel-item">
            <img src="../assets/images/Banner4.png" class="d-block w-100 banner-img" alt="Slide 2" />
            <div class="banner-overlay rounded-4"></div>
          </div>
        </div>
        <button class="carousel-control-prev modern-arrow" type="button" data-bs-target="#slideshow" data-bs-slide="prev">
          <span class="carousel-control-prev-icon"></span>
        </button>
        <button class="carousel-control-next modern-arrow" type="button" data-bs-target="#slideshow" data-bs-slide="next">
          <span class="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>

    <div class="row">
      <!-- Left Column -->
      <div class="col-md-9">
        <!-- Tiêu đề và nút lọc -->
        <div class="mb-4 d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center gap-3">
            <h2 class="main-title mb-0">
              Trang chủ <i class="fas fa-home"></i>
            </h2>
            <!-- Dropdown chọn số lượng bài đăng -->
            <div class="dropdown">
              <button class="btn btn-outline-primary rounded-pill px-3" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                Hiển thị: {{ pageSize }}
              </button>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#" @click.prevent="setPageSize(4)">4</a></li>
                <li><a class="dropdown-item" href="#" @click.prevent="setPageSize(8)">8</a></li>
                <li><a class="dropdown-item" href="#" @click.prevent="setPageSize(16)">16</a></li>
              </ul>
            </div>
          </div>

          <!-- Nút lọc -->
          <div class="dropdown">
            <button
              class="btn btn-outline-primary rounded-circle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              title="Lọc theo tag"
            >
              <i class="fas fa-filter"></i>
            </button>
            <ul class="dropdown-menu dropdown-menu-end">
              <li><a class="dropdown-item" href="#" @click.prevent="selectedTag = ''">Tất Cả</a></li>
              <li><a class="dropdown-item" href="#" @click.prevent="selectedTag = 'Công Nghệ'">Công Nghệ</a></li>
              <li><a class="dropdown-item" href="#" @click.prevent="selectedTag = 'Đời Sống'">Đời Sống</a></li>
              <li><a class="dropdown-item" href="#" @click.prevent="selectedTag = 'Du Lịch'">Du Lịch</a></li>
              <li><a class="dropdown-item" href="#" @click.prevent="selectedTag = 'Ẩm Thực'">Ẩm Thực</a></li>
            </ul>
          </div>
        </div>

        <!-- Danh sách bài đăng -->
        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div class="col" v-for="post in paginatedPosts" :key="post.id">
            <div class="card post-card glassy-card shadow-lg p-3 h-100">
              <div class="card-content-wrapper d-flex flex-column h-100">
                <div class="media-box mb-3">
                  <img
                    v-if="post.imageUrl"
                    :src="post.imageUrl"
                    class="media-content rounded-3"
                    alt="Ảnh bài đăng"
                  />
                  <video
                    v-else-if="post.videoUrl"
                    :src="post.videoUrl"
                    class="media-content rounded-3"
                    controls
                  ></video>
                  <img
                    v-else
                    src="../assets/images/default-image.jpg"
                    class="media-content rounded-3"
                    alt="Ảnh mặc định"
                  />
                </div>

                <!-- Tiêu đề và Tag -->
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <h5 class="card-title post-title mb-0">{{ post.title }}</h5>
                  <span class="badge tag-badge">{{ post.tag }}</span>
                </div>

                <p class="card-text text-start flex-grow-1">
                  {{ post.showFull ? post.content : truncateText(post.content, 250) }}
                </p>

                <!-- Thông tin vị trí và thời gian đăng -->
                <div class="text-muted small mt-2">
                  <span v-if="post.location">
                    <i class="fas fa-map-marker-alt"></i> {{ post.location }} •
                  </span>
                  <span>
                    <strong>{{ post.author }}</strong> •
                    <span v-if="post.createdAt">{{ new Date(post.createdAt).toLocaleString('vi-VN') }}</span>
                    <span v-else>{{ new Date(post.id).toLocaleString('vi-VN') }}</span>
                  </span>
                </div>

                <div class="d-flex flex-wrap gap-2 mt-2">
                  <router-link
                    v-if="!post.showFull"
                    :to="`/post/${post.id}`"
                    class="btn btn-sm btn-outline-secondary modern-btn"
                  >
                    Xem thêm
                  </router-link>

                  <button
                    v-else
                    class="btn btn-sm btn-outline-secondary modern-btn"
                    @click="toggleShow(post)"
                  >
                    Thu gọn
                  </button>

                  <button class="btn btn-sm btn-outline-danger like-btn modern-btn" @click="post.likes = (post.likes || 0) + 1">
                    ❤️ {{ post.likes || 0 }}
                  </button>

                  <button
                    v-if="post.showFull"
                    class="btn btn-sm btn-primary modern-btn"
                    @click="post.showComments = !post.showComments"
                  >
                    {{ post.showComments ? 'Ẩn bình luận' : 'Xem bình luận' }}
                  </button>
                </div>

                <div v-if="post.showFull && post.showComments" class="comment-section mt-3">
                  <div v-if="post.comments.length" class="comments-box">
                    <div v-for="comment in post.comments" :key="comment.id" class="comment-item mb-3 p-2 rounded">
                      <div class="d-flex align-items-start gap-2">
                        <img :src="getAvatar(comment.author)" alt="Avatar" class="comment-avatar rounded-circle" />
                        <div class="flex-grow-1">
                          <div class="d-flex align-items-center mb-1">
                            <strong class="comment-author me-2">{{ comment.author }}</strong>
                            <small class="text-muted">{{ new Date(comment.createdAt).toLocaleString() }}</small>
                          </div>
                          <p class="comment-content mb-2">{{ comment.content }}</p>
                          
                          <!-- Nút Reply -->
                          <button class="btn btn-sm btn-outline-secondary me-2" @click="showReplyBox(comment)">
                            💬 Trả lời
                          </button>
                          
                          <!-- Form reply -->
                          <div v-if="comment.showReplyBox" class="mt-2">
                            <textarea class="form-control mb-2" v-model="comment.replyText" rows="2" placeholder="Nhập trả lời..."></textarea>
                            <div class="d-flex gap-2">
                              <button class="btn btn-sm btn-primary" @click="submitReply(post, comment)">Gửi</button>
                              <button class="btn btn-sm btn-outline-secondary" @click="cancelReply(comment)">Hủy</button>
                            </div>
                          </div>
                          
                          <!-- Hiển thị replies -->
                          <div v-if="comment.replies && comment.replies.length > 0" class="replies-container mt-3">
                            <div v-for="reply in comment.replies" :key="reply.id" class="reply-item bg-white p-2 rounded ms-4 border-start">
                              <div class="d-flex align-items-start gap-2">
                                <img :src="getAvatar(reply.author)" alt="Avatar" class="comment-avatar rounded-circle" style="width: 25px; height: 25px;" />
                                <div class="flex-grow-1">
                                  <div class="d-flex align-items-center mb-1">
                                    <strong class="comment-author me-2" style="font-size: 0.85rem;">{{ reply.author }}</strong>
                                    <small class="text-muted" style="font-size: 0.75rem;">{{ new Date(reply.createdAt).toLocaleString() }}</small>
                                  </div>
                                  <p class="comment-content mb-0" style="font-size: 0.9rem;">{{ reply.content }}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div v-else class="text-muted">Chưa có bình luận nào.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <nav v-if="totalPages > 1" class="mt-4 d-flex justify-content-center">
          <ul class="pagination">
            <li class="page-item" :class="{ disabled: currentPage === 1 }">
              <a class="page-link" href="#" @click.prevent="goToPage(currentPage - 1)">&laquo;</a>
            </li>
            <li v-for="page in totalPages" :key="page" class="page-item" :class="{ active: currentPage === page }">
              <a class="page-link" href="#" @click.prevent="goToPage(page)">{{ page }}</a>
            </li>
            <li class="page-item" :class="{ disabled: currentPage === totalPages }">
              <a class="page-link" href="#" @click.prevent="goToPage(currentPage + 1)">&raquo;</a>
            </li>
          </ul>
        </nav>
      </div>

      <!-- Sidebar -->
      <div class="col-md-3 sidebar-right">
        <div class="sidebar-bg-wrapper">
          <div class="sidebar-glass rounded-4 shadow-lg p-3 mb-4">
            <div class="search-box mb-4">
              <input type="text" class="form-control modern-input" v-model="searchKeyword" placeholder="Tìm kiếm bài viết..." />
            </div>
            <div class="popular-posts mb-4" v-if="posts.length">
              <h5 class="sidebar-title">Bài Đăng Tiêu Biểu</h5>
              <div class="popular-post">
                <img :src="posts[0].imageUrl" class="img-fluid rounded-3 mb-2" alt="Popular" />
                <p class="text-muted small">{{ posts[0].date || 'JUNE 25, 2025' }}</p>
                <strong>{{ posts[0].title }}</strong>
              </div>
            </div>
            <div class="recent-posts mb-4">
              <h5 class="sidebar-title">🕒 Bài Đăng Gần Đây</h5>
              <ul class="list-unstyled">
                <li v-for="p in posts.slice(0, 5)" :key="p.id" class="mb-2 border-bottom pb-1">
                  <div class="small fw-bold">{{ p.title }}</div>
                  <div class="text-muted small">{{ p.date || 'JUNE 25, 2025' }}</div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="footer-glass text-white mt-5 pt-4 pb-3 rounded-4 shadow-lg">
      <div class="container">
        <div class="row">
          <div class="col-md-6 mb-3">
            <h5 class="text-uppercase mb-3">📍 Thông tin liên hệ</h5>
            <p><i class="fas fa-map-marker-alt me-2"></i> Cơ sở Hiệp Hòa - FPT Polytechnic Đồng Nai</p>
            <p><i class="fas fa-phone me-2"></i>0251 123 4567</p>
            <p><i class="fas fa-envelope me-2"></i>dongnai@fpt.edu.vn</p>
          </div>
          <div class="col-md-6 mb-3">
            <h5 class="text-uppercase mb-3">🗺️ Bản đồ</h5>
            <div class="map-box rounded-3 shadow-sm" style="height: 150px; overflow: hidden;">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62677.43558847061!2d106.76488285820311!3d10.937689799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174dffcc5ecddb9%3A0xc8971ea2ed8e08a1!2sFPT%20Polytechnic%20College%20Dong%20Nai!5e0!3m2!1sen!2s!4v1750253654058!5m2!1sen!2s"
                width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import { getAvatar } from '../stores/auth.js'

const posts = ref([])
const searchKeyword = ref('')
const selectedTag = ref('')

// Pagination state
const pageSize = ref(8)
const currentPage = ref(1)

const setPageSize = (size) => {
  pageSize.value = size
  currentPage.value = 1
}

const goToPage = (page) => {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
}

const truncateText = (text, maxLength) => {
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text
}

const toggleShow = (post) => {
  post.showFull = !post.showFull
  if (!post.showFull) post.showComments = false
}

const fetchCommentsForPost = async (postId) => {
  try {
    const res = await axios.get(`http://localhost:3001/comments?postId=${postId}`)
    return res.data
  } catch (err) {
    console.warn('Lỗi khi lấy bình luận:', err)
    return []
  }
}

const fetchPosts = async () => {
  try {
    const res = await axios.get('http://localhost:3001/posts')
    posts.value = await Promise.all(
      res.data.map(async (post) => {
        const comments = await fetchCommentsForPost(post.id)
        return {
          ...post,
          showFull: false,
          showComments: false,
          comments
        }
      })
    )
  } catch (err) {
    console.error('Lỗi khi tải bài viết:', err)
  }
}

const filteredPosts = computed(() => {
  let filtered = posts.value

  if (selectedTag.value) {
    filtered = filtered.filter(post => post.tag === selectedTag.value)
  }

  const keyword = searchKeyword.value.trim().toLowerCase()
  if (keyword) {
    filtered = filtered.filter(post =>
      post.title.toLowerCase().includes(keyword) ||
      post.content.toLowerCase().includes(keyword)
    )
  }

  return filtered
})

const totalPages = computed(() => {
  return Math.ceil(filteredPosts.value.length / pageSize.value)
})

const paginatedPosts = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredPosts.value.slice(start, start + pageSize.value)
})

onMounted(fetchPosts)
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lora&display=swap');

.home-container {
  margin-left: 130px;
  font-family: 'Lora', serif;
  min-height: 100vh;
  padding-bottom: 32px;
}

/* Thêm CSS để làm cho các thẻ cùng hàng có chiều cao bằng nhau */
.row-cols-1.row-cols-md-2 {
  display: flex;
  flex-wrap: wrap;
}

.row-cols-1.row-cols-md-2 .col {
  display: flex;
  margin-bottom: 1.5rem;
}

.row-cols-1.row-cols-md-2 .col .post-card {
  width: 100%;
  display: flex;
  flex-direction: column;
}

/* Đảm bảo wrapper có chiều cao đầy đủ */
.card-content-wrapper {
  height: 100%;
}

/* Đảm bảo phần nội dung chính của thẻ có thể mở rộng */
.card-text.flex-grow-1 {
  flex: 1;
  min-height: 0;
}

.banner-glass,
.carousel-fixed {
  min-height: 320px;
  max-height: 340px;
  height: 320px;
  overflow: hidden;
}
.banner-img {
  min-height: 320px;
  max-height: 340px;
  height: 320px;
  object-fit: cover;
  width: 100%;
}

.banner-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(90deg, rgba(125,92,233,0.18) 0%, rgba(60,91,227,0.18) 100%);
  z-index: 2;
  pointer-events: none;
}

.carousel-fixed {
  margin-bottom: 0;
  width: 100%;
}

.carousel-fixed .carousel-item {
  height: 100%;
}

.carousel-fixed .carousel-item img {
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.modern-arrow {
  filter: drop-shadow(0 2px 8px rgba(60,91,227,0.18));
  z-index: 3;
}

.main-title {
  text-align: left;
  font-size: 2.2rem;
  font-weight: bold;
  color: #3c5be3;
  letter-spacing: 1px;
  margin-top: 12px;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.main-title i {
  color: #7d5ce9;
  font-size: 1.5rem;
}

.post-card {
  border-radius: 20px;
  background: rgba(255,255,255,0.85);
  transition: transform 0.2s cubic-bezier(.4,2,.6,1), box-shadow 0.2s;
  overflow: hidden;
  box-shadow: 0 4px 24px 0 rgba(60,91,227,0.10);
  border: none;
}

.post-card:hover {
  transform: translateY(-6px) scale(1.01);
  box-shadow: 0 8px 32px 0 rgba(60,91,227,0.18);
}

.glassy-card {
  background: rgba(255,255,255,0.55);
  backdrop-filter: blur(8px) saturate(180%);
  -webkit-backdrop-filter: blur(8px) saturate(180%);
  border: 1.5px solid rgba(125,92,233,0.10);
}

.media-box {
  width: 100%;
  height: 220px;
  overflow: hidden;
  border-radius: 16px;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.media-content {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 16px;
}

.post-title {
  font-weight: bold;
  font-size: 1.25rem;
  color: #3c5be3;
  margin-bottom: 8px;
}

.tag-badge {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: #fff;
  font-weight: 500;
  border-radius: 12px;
  font-size: 0.95rem;
  padding: 6px 14px;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
}

.card-text {
  font-size: 1rem;
  color: #333;
  margin-bottom: 0.5rem;
}

.like-btn {
  width: auto;
  border-radius: 20px;
  padding: 0 12px;
  background: rgba(255,255,255,0.7);
  color: #e74c3c;
  border: 1.5px solid #e74c3c;
  transition: background 0.2s, color 0.2s;
}

.like-btn:hover {
  background: #e74c3c;
  color: #fff;
}

.modern-btn {
  border-radius: 12px !important;
  font-weight: 500;
  background: rgba(255,255,255,0.7);
  color: #3c5be3;
  border: 1.5px solid #3c5be3;
  transition: background 0.2s, color 0.2s;
}

.modern-btn:hover, .modern-btn:focus {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: #fff;
}

.comment-section {
  background-color: #f8f9fa;
  padding: 10px;
  border-radius: 10px;
  max-height: 150px;
  overflow-y: auto;
  border: 1px solid #dee2e6;
  font-size: 0.95rem;
}

.comment-avatar {
  width: 30px;
  height: 30px;
  object-fit: cover;
  border: 2px solid #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  flex-shrink: 0;
}

.comment-item {
  background-color: #fff !important;
  border-left: 3px solid #007bff;
  transition: all 0.2s ease;
}

.comment-item:hover {
  background-color: #f8f9fa !important;
}

.comment-author {
  color: #333;
  font-size: 0.85rem;
  font-weight: 600;
}

.comment-content {
  color: #555;
  font-size: 0.8rem;
  line-height: 1.4;
}

.sidebar-bg-wrapper {
  background: linear-gradient(135deg, #e0e7ff 60%, #c7d2fe 100%);
  border-radius: 32px;
  min-height: 100%;
  padding: 18px 8px 18px 8px;
  box-shadow: 0 8px 32px 0 rgba(60,91,227,0.08);
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  margin-top: 32px; /* Align with main content below banner */
}

.sidebar-right {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.sidebar-glass {
  background: rgba(255,255,255,0.55);
  backdrop-filter: blur(8px) saturate(180%);
  -webkit-backdrop-filter: blur(8px) saturate(180%);
  border: 1.5px solid rgba(125,92,233,0.10);
}

.sidebar-title {
  font-size: 1.1rem;
  font-weight: bold;
  color: #3c5be3;
  margin-bottom: 12px;
}

.search-box input.modern-input {
  border-radius: 25px;
  padding-left: 15px;
  font-size: 1rem;
  background: rgba(255,255,255,0.7);
  border: 1.5px solid #7d5ce9;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
  transition: border 0.2s;
}

.search-box input.modern-input:focus {
  border: 1.5px solid #3c5be3;
  outline: none;
}

.popular-post img {
  width: 100%;
  max-height: 150px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
}

.footer-glass {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  opacity: 0.95;
  font-family: 'Lora', serif;
  font-size: 0.98rem;
  text-align: left;
  border-radius: 24px;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.18);
}

footer h5 {
  font-weight: bold;
}

.sidebar-right h5,
.sidebar-right p,
.sidebar-right strong,
.sidebar-right .text-muted,
.sidebar-right ul,
.sidebar-right li {
  text-align: left;
}
</style>