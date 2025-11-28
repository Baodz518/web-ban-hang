<template>
  <div class="post-detail-outer">
    <!-- Banner/Slideshow -->
    <div id="postdetail-slideshow" class="carousel slide postdetail-banner-glass rounded-4 shadow-lg mb-4" data-bs-ride="carousel" data-bs-interval="3000">
      <div class="carousel-inner carousel-fixed rounded-4">
        <div class="carousel-item active">
          <img src="../assets/images/Banner3.png" class="d-block w-100 banner-img" alt="Slide 1" />
        </div>
        <div class="carousel-item">
          <img src="../assets/images/Banner4.png" class="d-block w-100 banner-img" alt="Slide 2" />
        </div>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#postdetail-slideshow" data-bs-slide="prev">
        <span class="carousel-control-prev-icon"></span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#postdetail-slideshow" data-bs-slide="next">
        <span class="carousel-control-next-icon"></span>
      </button>
    </div>

    <!-- Nút quay lại -->
    <router-link to="/" class="btn btn-secondary mb-3 back-btn">← Quay lại</router-link>

    <!-- Chi tiết bài viết -->
    <div v-if="post" class="postdetail-glass-card shadow-lg p-4 text-start">
      <div class="row g-3 align-items-center">
        <div class="col-md-4">
          <div v-if="post.imageUrl">
            <img :src="post.imageUrl" class="post-media-fixed" alt="Ảnh bài đăng" />
          </div>
          <div v-else-if="post.videoUrl">
            <video :src="post.videoUrl" class="post-media-fixed" controls></video>
          </div>
        </div>
        <div class="col-md-8">
          <h2 class="postdetail-title mb-2">{{ post.title }}</h2>
          <div class="postdetail-meta mb-2">
            <span class="badge postdetail-tag">{{ post.tag }}</span>
          </div>
          <p class="postdetail-content">{{ post.content }}</p>
          
          <!-- Thông tin vị trí và thời gian đăng -->
          <div class="postdetail-info mt-3">
            <div class="d-flex align-items-center gap-3 text-muted">
              <span v-if="post.location" class="postdetail-location">
                <i class="fas fa-map-marker-alt"></i> {{ post.location }}
              </span>
              <span class="postdetail-author">
                <i class="fas fa-user"></i> <strong>{{ post.author }}</strong>
              </span>
              <span class="postdetail-time">
                <i class="fas fa-calendar-alt"></i> 
                <span v-if="post.createdAt">{{ new Date(post.createdAt).toLocaleString('vi-VN') }}</span>
                <span v-else>{{ new Date(post.id).toLocaleString('vi-VN') }}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <!-- Các nút -->
      <div class="d-flex justify-content-around mt-4 postdetail-action-row">
        <button class="icon-button-glass" @click="toggleLike" :class="{ active: userVote === 'like' }">
          <i class="fas fa-thumbs-up"></i> <span>{{ post.likes }}</span>
        </button>
        <button class="icon-button-glass" @click="toggleDislike" :class="{ active: userVote === 'dislike' }">
          <i class="fas fa-thumbs-down"></i> <span>{{ post.dislikes }}</span>
        </button>
        <button class="icon-button-glass" @click="showComments = !showComments" :class="{ active: showComments }">
          <i class="fas fa-comment"></i> <span>{{ comments.length }}</span>
        </button>
      </div>
      <!-- Hiển thị bình luận -->
      <transition name="fade">
        <div v-if="showComments" class="mt-4 postdetail-comments-glass">
          <hr />
          <h5 class="mb-3"><i class="bi bi-chat-dots"></i> Bình luận</h5>
          <div v-if="comments.length">
            <div v-for="c in comments" :key="c.id" class="comment-card-glass mb-3">
              <div class="d-flex align-items-center gap-2 mb-1">
                <strong class="comment-author">{{ c.author }}</strong>
                <span class="comment-date">{{ new Date(c.createdAt).toLocaleString() }}</span>
              </div>
              <div class="comment-content mb-2">{{ c.content }}</div>
              <div class="d-flex gap-2">
                <button class="small-icon-button-glass" @click="toggleCommentLike(c)" :class="{ active: c.userVote === 'like' }">
                  <i class="fas fa-thumbs-up"></i> <span>{{ c.likes || 0 }}</span>
                </button>
                <button class="small-icon-button-glass" @click="toggleCommentDislike(c)" :class="{ active: c.userVote === 'dislike' }">
                  <i class="fas fa-thumbs-down"></i> <span>{{ c.dislikes || 0 }}</span>
                </button>
                <button class="small-icon-button-glass" @click="c.showReply = !c.showReply" :class="{ active: c.showReply }">
                  <i class="fas fa-reply"></i>
                </button>
              </div>
              <div v-if="c.showReply" class="mt-2">
                <textarea class="form-control mb-2" rows="2" v-model="c.replyText" placeholder="Nhập phản hồi..."></textarea>
                <button class="btn btn-sm btn-primary" @click="submitReply(c)">Gửi phản hồi</button>
              </div>
              <div v-if="c.replies && c.replies.length" class="mt-2 ps-3 border-start">
                <div v-for="r in c.replies" :key="r.id" class="bg-white p-2 rounded mb-2">
                  <strong>{{ r.author }}</strong>: {{ r.content }}
                  <div class="text-muted small">{{ new Date(r.createdAt).toLocaleString() }}</div>
                </div>
              </div>
            </div>
          </div>
          <div v-else class="text-muted">Chưa có bình luận nào.</div>
          <div class="mt-3">
            <textarea class="form-control mb-2" rows="3" v-model="newComment" placeholder="Nhập bình luận..."></textarea>
            <button class="btn btn-primary" @click="submitComment">Gửi bình luận</button>
          </div>
        </div>
      </transition>
    </div>
    <div v-else class="text-muted">Đang tải bài viết...</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRoute } from 'vue-router'

const route = useRoute()
const postId = route.params.id
const post = ref(null)
const comments = ref([])
const newComment = ref('')
const showComments = ref(false)
const userVote = ref(localStorage.getItem(`vote_${postId}`) || '')

const fetchPost = async () => {
  try {
    const res = await axios.get(`http://localhost:3001/posts/${postId}`)
    post.value = { ...res.data, likes: res.data.likes || 0, dislikes: res.data.dislikes || 0 }
  } catch (err) {
    console.error('Không thể tải bài viết:', err)
  }
}

const fetchComments = async () => {
  try {
    const res = await axios.get(`http://localhost:3001/comments?postId=${postId}`)
    comments.value = res.data.map(c => ({ ...c, userVote: '', showReply: false, replyText: '', replies: [] }))
  } catch (err) {
    console.warn('Lỗi khi lấy bình luận:', err)
  }
}

const toggleLike = () => {
  if (userVote.value === 'like') {
    post.value.likes--
    userVote.value = ''
    localStorage.removeItem(`vote_${postId}`)
  } else {
    if (userVote.value === 'dislike') post.value.dislikes--
    post.value.likes++
    userVote.value = 'like'
    localStorage.setItem(`vote_${postId}`, 'like')
  }
}

const toggleDislike = () => {
  if (userVote.value === 'dislike') {
    post.value.dislikes--
    userVote.value = ''
    localStorage.removeItem(`vote_${postId}`)
  } else {
    if (userVote.value === 'like') post.value.likes--
    post.value.dislikes++
    userVote.value = 'dislike'
    localStorage.setItem(`vote_${postId}`, 'dislike')
  }
}

const toggleCommentLike = (comment) => {
  if (comment.userVote === 'like') {
    comment.likes--
    comment.userVote = ''
  } else {
    if (comment.userVote === 'dislike') comment.dislikes--
    comment.likes = (comment.likes || 0) + 1
    comment.userVote = 'like'
  }
}

const toggleCommentDislike = (comment) => {
  if (comment.userVote === 'dislike') {
    comment.dislikes--
    comment.userVote = ''
  } else {
    if (comment.userVote === 'like') comment.likes--
    comment.dislikes = (comment.dislikes || 0) + 1
    comment.userVote = 'dislike'
  }
}

const submitReply = (comment) => {
  if (!comment.replyText.trim()) return alert('Vui lòng nhập phản hồi.')
  const reply = {
    id: Date.now(),
    author: localStorage.getItem('username') || 'Ẩn danh',
    content: comment.replyText,
    createdAt: new Date().toISOString()
  }
  comment.replies = comment.replies || []
  comment.replies.push(reply)
  comment.replyText = ''
}

const submitComment = async () => {
  if (!newComment.value.trim()) return alert('Vui lòng nhập bình luận.')
  try {
    await axios.post('http://localhost:3001/comments', {
      postId: Number(postId),
      content: newComment.value,
      author: localStorage.getItem('username') || 'Ẩn danh',
      createdAt: new Date().toISOString()
    })
    newComment.value = ''
    await fetchComments()
  } catch (err) {
    console.error('Không thể gửi bình luận:', err)
  }
}

onMounted(() => {
  fetchPost()
  fetchComments()
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lora&display=swap');
.post-detail-outer {
  min-height: 100vh;
  width: 1200px;
  background: linear-gradient(120deg, #e0e7ff 0%, #f8fafc 100%);
  font-family: 'Lora', serif;
  padding-bottom: 32px;
  padding-top: 20px;
  padding-left: 20px;
  padding-right: 20px;
  margin-left: 145px;
  border-radius: 16px;
}
.postdetail-banner-glass {
  position: relative;
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  border: 1.5px solid rgba(255,255,255,0.25);
  overflow: hidden;

}
.banner-img {
  border-radius: 0px;
  min-height: 220px;
  max-height: 320px;
  object-fit: cover;
  width: 100%;
  filter: brightness(0.95) contrast(1.05);
}
.back-btn {
  border-radius: 12px;
  font-weight: 500;
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: #fff;
  border: none;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
  padding: 8px 24px;
  font-size: 1rem;
  transition: background 0.2s;
}
.back-btn:hover {
  background: #3c5be3;
}
.postdetail-glass-card {
  max-width: 900px;
  margin: 0 auto 32px auto;
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border-radius: 32px;
  box-shadow: 0 8px 32px 0 rgba(60,91,227,0.12);
  overflow: hidden;
  position: relative;
  padding: 32px 32px 24px 32px;
}
.postdetail-title {
  font-family: 'Lora', serif;
  font-size: 2rem;
  font-weight: bold;
  color: #3c5be3;
  margin-bottom: 2px;
}
.postdetail-meta {
  font-size: 1rem;
  color: #6c757d;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.postdetail-tag {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: #fff;
  font-weight: 500;
  border-radius: 12px;
  font-size: 0.95rem;
  padding: 6px 14px;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
}
.postdetail-date {
  color: #3c5be3;
  font-size: 0.98rem;
  display: flex;
  align-items: center;
  gap: 4px;
}
.postdetail-content {
  font-size: 1.08rem;
  color: #222;
  margin-top: 8px;
}
.postdetail-action-row {
  gap: 24px;
}
.icon-button-glass {
  background: rgba(255,255,255,0.7);
  border: none;
  font-size: 1.4rem;
  color: #3c5be3;
  cursor: pointer;
  border-radius: 16px;
  padding: 8px 18px;
  transition: background 0.2s, color 0.2s;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
  display: flex;
  align-items: center;
  gap: 6px;
}
.icon-button-glass.active, .icon-button-glass:hover {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: #fff;
}
.postdetail-comments-glass {
  background: rgba(255,255,255,0.7);
  border-radius: 18px;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
  padding: 24px 18px 12px 18px;
  margin-top: 18px;
}
.comment-card-glass {
  background: rgba(255,255,255,0.85);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
  padding: 12px 16px 8px 16px;
  margin-bottom: 12px;
}
.comment-author {
  color: #3c5be3;
  font-weight: 600;
}
.comment-date {
  color: #6c757d;
  font-size: 0.95rem;
}
.comment-content {
  font-size: 1.05rem;
  color: #222;
}
.small-icon-button-glass {
  background: rgba(255,255,255,0.7);
  border: none;
  font-size: 1.1rem;
  color: #3c5be3;
  cursor: pointer;
  border-radius: 10px;
  padding: 4px 12px;
  transition: background 0.2s, color 0.2s;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
  display: flex;
  align-items: center;
  gap: 4px;
}
.small-icon-button-glass.active, .small-icon-button-glass:hover {
  background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
  color: #fff;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
@media (max-width: 900px) {
  .post-detail-outer {
    padding-left: 0;
    padding-right: 0;
  }
  .postdetail-glass-card {
    max-width: 99vw;
    padding: 16px 4vw 12px 4vw;
  }
  .postdetail-banner-glass {
    margin-top: 8px;
  }
}
.post-media-fixed {
  width: 100%;
  max-width: 350px;
  height: 220px;
  object-fit: cover;
  border-radius: 16px;
  background: #f8f9fa;
  box-shadow: 0 2px 8px rgba(60,91,227,0.10);
  display: block;
}

.postdetail-info {
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 12px;
  border-left: 4px solid #3c5be3;
}

.postdetail-location,
.postdetail-author,
.postdetail-time {
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 6px;
}

.postdetail-location {
  color: #28a745;
}

.postdetail-author {
  color: #3c5be3;
}

.postdetail-time {
  color: #6c757d;
}

.postdetail-info i {
  font-size: 0.9rem;
}
</style>