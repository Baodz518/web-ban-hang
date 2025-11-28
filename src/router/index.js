// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import Profile from '../pages/Profile.vue'
import Post from '../pages/Post.vue'
import About from '../pages/About.vue'
import PostDetail from '../pages/PostDetail.vue'
import Statistic from '../pages/Statistic.vue'
import Manager from '../pages/Manager.vue'

const routes = [
  { path: '/', component: Home, name: 'Home' },
  { path: '/login', component: Login, name: 'Login' },
  { path: '/register', component: Register, name: 'Register' },
  { path: '/profile', component: Profile, name: 'Profile', meta: { requiresAuth: true } },
  { path: '/post', component: Post, name: 'Post', meta: { requiresAuth: true } },
  { path: '/about', component: About, name: 'About', meta: { requiresAuth: true } },
  { path: '/post/:id', component: PostDetail, name: 'PostDetail',meta: { requiresAuth: true } },
  { path: '/statistic', component: Statistic, name: 'Statistic' },
  { path: '/manager', component: Manager, name: 'Manager', meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// ✅ Global Navigation Guard
router.beforeEach((to, from, next) => {
  // Định nghĩa các trang công khai (không yêu cầu đăng nhập)
  const publicPages = ['/', '/login', '/register'];
  // Kiểm tra xem route hiện tại có yêu cầu xác thực không
  const authRequired = to.meta.requiresAuth;
  // Kiểm tra trạng thái đăng nhập của người dùng
  const loggedIn = localStorage.getItem('token');
  const role = localStorage.getItem('role') || 'user';

  // Chặn truy cập trang thống kê nếu không phải admin
  if (to.path === '/statistic' && role !== 'admin') {
    return next('/'); // hoặc next('/login') nếu muốn
  }

  // Chặn truy cập trang quản lý người dùng nếu không phải admin
  if (to.path === '/manager' && role !== 'admin') {
    return next('/');
  }

  if (authRequired && !loggedIn) {
    // Nếu trang yêu cầu xác thực VÀ người dùng CHƯA đăng nhập, chuyển hướng về trang đăng nhập
    return next('/login');
  }
  // Ngược lại, cho phép truy cập
  next();
});

export default router