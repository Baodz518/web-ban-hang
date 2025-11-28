<template>
  <div v-if="isAdmin" class="manager-container">
    <div class="manager-header">
      <h1 class="manager-title">
        <i class="bi bi-people-fill"></i>
        Quản lý người dùng
      </h1>
      <p class="manager-subtitle">Quản lý và điều chỉnh quyền truy cập của người dùng</p>
    </div>

    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon">
          <i class="bi bi-people"></i>
        </div>
        <div class="stat-content">
          <h3>{{ users.length }}</h3>
          <p>Tổng số người dùng</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon admin">
          <i class="bi bi-shield-check"></i>
        </div>
        <div class="stat-content">
          <h3>{{ adminCount }}</h3>
          <p>Quản trị viên</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon user">
          <i class="bi bi-person"></i>
        </div>
        <div class="stat-content">
          <h3>{{ userCount }}</h3>
          <p>Người dùng thường</p>
        </div>
      </div>
    </div>

    <div class="table-container">
      <div class="table-header">
        <h2>Danh sách người dùng</h2>
        <div class="search-box">
          <i class="bi bi-search"></i>
          <input 
            type="text" 
            v-model="searchTerm" 
            placeholder="Tìm kiếm người dùng..."
            class="search-input"
          >
        </div>
      </div>

      <div class="table-wrapper">
        <table class="users-table">
          <thead>
            <tr>
              <th>STT</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(user, index) in filteredUsers" :key="user.id" class="user-row">
              <td class="stt-cell">{{ index + 1 }}</td>
              <td class="username-cell">
                <div class="user-info">
                  <div class="user-avatar">
                    <i :class="user.role === 'admin' ? 'bi bi-shield-check' : 'bi bi-person'"></i>
                  </div>
                  <span>{{ user.username }}</span>
                  <span v-if="user.username === currentUsername" class="current-user-badge">Bạn</span>
                </div>
              </td>
              <td class="email-cell">{{ user.email }}</td>
              <td class="role-cell">
                <select 
                  v-model="user.role" 
                  :disabled="user.username === currentUsername"
                  class="role-select"
                  :class="{ 'admin-role': user.role === 'admin', 'user-role': user.role === 'user' }"
                >
                  <option value="user">Người dùng</option>
                  <option value="admin">Quản trị viên</option>
                </select>
              </td>
              <td class="actions-cell">
                <button 
                  @click="updateRole(user)" 
                  :disabled="user.username === currentUsername"
                  class="btn btn-save"
                  title="Lưu thay đổi"
                >
                  <i class="bi bi-check-circle"></i>
                  Lưu
                </button>
                <button 
                  @click="deleteUser(user.id)" 
                  :disabled="user.username === currentUsername"
                  class="btn btn-delete"
                  title="Xóa người dùng"
                >
                  <i class="bi bi-trash"></i>
                  Xóa
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <div v-else class="access-denied">
    <div class="denied-content">
      <i class="bi bi-lock-fill"></i>
      <h2>Không có quyền truy cập</h2>
      <p>Bạn không có quyền truy cập trang quản lý này.</p>
      <button @click="router.push('/')" class="btn btn-primary">Về trang chủ</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const users = ref([])
const searchTerm = ref('')
const isAdmin = localStorage.getItem('role') === 'admin'
const currentUsername = localStorage.getItem('username') || ''

// Computed properties
const filteredUsers = computed(() => {
  if (!searchTerm.value) return users.value
  return users.value.filter(user => 
    user.username.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.value.toLowerCase())
  )
})

const adminCount = computed(() => {
  return users.value.filter(user => user.role === 'admin').length
})

const userCount = computed(() => {
  return users.value.filter(user => user.role === 'user').length
})

onMounted(async () => {
  if (!isAdmin) return
  try {
    const res = await fetch('http://localhost:3001/users')
    users.value = await res.json()
  } catch (e) {
    alert('Không thể tải danh sách user')
  }
})

function deleteUser(id) {
  if (confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
    fetch(`http://localhost:3001/users/${id}`, {
      method: 'DELETE'
    })
    .then(res => {
      if (!res.ok) throw new Error('Lỗi khi xóa user')
      users.value = users.value.filter(user => user.id !== id)
      alert('Xóa người dùng thành công!')
    })
    .catch(() => alert('Xóa người dùng thất bại!'))
  }
}

function updateRole(user) {
  fetch(`http://localhost:3001/users/${user.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: user.role })
  })
    .then(res => {
      if (!res.ok) throw new Error('Lỗi khi cập nhật role')
      alert('Cập nhật role thành công!')
    })
    .catch(() => alert('Cập nhật role thất bại!'))
}
</script>

<style scoped>
.manager-container {
  max-width: 1200px;
  margin-left: 230px;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.manager-header {
  text-align: center;
  width: 1000px;
  margin-bottom: 40px;
  padding: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15px;
  color: white;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.manager-title {
  font-size: 2.5rem;
  margin: 0 0 10px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.manager-title i {
  font-size: 2rem;
}

.manager-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 0;
}

.stats-cards {
  display: grid;
  width: 1000px;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  display: flex;
  align-items: center;
  gap: 20px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  min-height: 120px;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-icon.admin {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-icon.user {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-content h3 {
  font-size: 2rem;
  margin: 0 0 5px 0;
  color: #333;
}

.stat-content p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.table-container {
  width: 1000px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  overflow: hidden;
}

.table-header {
  padding: 25px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8f9fa;
}

.table-header h2 {
  margin: 0;
  color: #333;
  font-size: 1.5rem;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-box i {
  position: absolute;
  left: 15px;
  color: #666;
}

.search-input {
  padding: 12px 15px 12px 45px;
  border: 1px solid #ddd;
  border-radius: 25px;
  width: 300px;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.3s ease;
}

.search-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.table-wrapper {
  overflow-x: auto;
}

.users-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.users-table th {
  background: #f8f9fa;
  padding: 15px;
  text-align: left;
  font-weight: 600;
  color: #333;
  border-bottom: 2px solid #eee;
}

.users-table td {
  padding: 15px;
  border-bottom: 1px solid #eee;
  vertical-align: middle;
}

.user-row:hover {
  background: #f8f9fa;
  transition: background 0.3s ease;
}

.stt-cell {
  font-weight: 600;
  color: #666;
  width: 60px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.8rem;
}

.current-user-badge {
  background: #28a745;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
}

.role-select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  outline: none;
  font-size: 0.9rem;
  transition: border-color 0.3s ease;
}

.role-select:focus {
  border-color: #667eea;
}

.role-select.admin-role {
  background: #fff5f5;
  border-color: #f56565;
  color: #c53030;
}

.role-select.user-role {
  background: #f0fff4;
  border-color: #48bb78;
  color: #2f855a;
}

.actions-cell {
  display: flex;
  gap: 8px;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.3s ease;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-save {
  background: #28a745;
  color: white;
}

.btn-save:hover:not(:disabled) {
  background: #218838;
  transform: translateY(-2px);
}

.btn-delete {
  background: #dc3545;
  color: white;
}

.btn-delete:hover:not(:disabled) {
  background: #c82333;
  transform: translateY(-2px);
}

.btn-primary {
  background: #667eea;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #5a6fd8;
  transform: translateY(-2px);
}

.access-denied {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
}

.denied-content {
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.denied-content i {
  font-size: 4rem;
  color: #dc3545;
  margin-bottom: 20px;
}

.denied-content h2 {
  color: #333;
  margin-bottom: 10px;
}

.denied-content p {
  color: #666;
  margin-bottom: 20px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .manager-container {
    padding: 10px;
  }
  
  .manager-title {
    font-size: 2rem;
  }
  
  .stats-cards {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .stat-card {
    min-height: 100px;
    padding: 20px;
  }
  
  .table-header {
    flex-direction: column;
    gap: 15px;
  }
  
  .search-input {
    width: 100%;
  }
  
  .actions-cell {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 1024px) and (min-width: 769px) {
  .stats-cards {
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
  }
  
  .stat-card {
    padding: 20px;
    gap: 15px;
  }
  
  .stat-content h3 {
    font-size: 1.5rem;
  }
  
  .stat-content p {
    font-size: 0.8rem;
  }
}

/* Animation for table rows */
.user-row {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
