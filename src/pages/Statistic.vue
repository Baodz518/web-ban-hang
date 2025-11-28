<template>
    <div class="statistic-outer">
        <!-- Banner/Slideshow -->
        <div id="statistic-slideshow" class="carousel slide statistic-banner-glass rounded-4 shadow-lg mb-4"
            data-bs-ride="carousel" data-bs-interval="3000">
            <div class="carousel-inner carousel-fixed rounded-4">
                <div class="carousel-item active">
                    <img src="../assets/images/Banner3.png" class="d-block w-100 banner-img" alt="Slide 1" />
                </div>
                <div class="carousel-item">
                    <img src="../assets/images/Banner4.png" class="d-block w-100 banner-img" alt="Slide 2" />
                </div>
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#statistic-slideshow"
                data-bs-slide="prev">
                <span class="carousel-control-prev-icon"></span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#statistic-slideshow"
                data-bs-slide="next">
                <span class="carousel-control-next-icon"></span>
            </button>
        </div>

        <div class="statistic-glass-card shadow-lg p-4 text-center">
            <h2 class="statistic-title mb-4">Thống Kê Bài Đăng</h2>
            <div class="toggle-group mb-4">
                <button :class="['toggle-btn', { active: mode === 'tag' }]" @click="mode = 'tag'">
                    Theo Tag
                </button>
                <button :class="['toggle-btn', { active: mode === 'date' }]" @click="mode = 'date'">
                    Theo Ngày Trong Tháng
                </button>
            </div>
            <div class="chart-container">
                <canvas v-if="mode === 'tag'" ref="tagChart"></canvas>
                <canvas v-else ref="dateChart"></canvas>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import axios from 'axios'
import Chart from 'chart.js/auto'

const mode = ref('tag')
const posts = ref([])
const tagChart = ref(null)
const dateChart = ref(null)
let tagChartInstance = null
let dateChartInstance = null

const fetchPosts = async () => {
    try {
        const res = await axios.get('http://localhost:3001/posts')
        posts.value = res.data
        renderCharts()
    } catch (err) {
        console.error('Không thể tải bài viết:', err)
    }
}

const renderCharts = () => {
    // Destroy old charts if exist
    if (tagChartInstance) { tagChartInstance.destroy() }
    if (dateChartInstance) { dateChartInstance.destroy() }

    // Bar chart by tag
    if (tagChart.value) {
        const tagCounts = {}
        posts.value.forEach(p => {
            tagCounts[p.tag] = (tagCounts[p.tag] || 0) + 1
        })
        tagChartInstance = new Chart(tagChart.value, {
            type: 'bar',
            data: {
                labels: Object.keys(tagCounts),
                datasets: [{
                    label: 'Số lượng bài đăng',
                    data: Object.values(tagCounts),
                    backgroundColor: [
                        'rgba(60,91,227,0.7)',
                        'rgba(125,92,233,0.7)',
                        'rgba(0,191,255,0.7)',
                        'rgba(255,99,132,0.7)',
                        'rgba(255,206,86,0.7)'
                    ],
                    borderRadius: 12
                }]
            }, options: {
                responsive: true,
                plugins: {
                    legend: { display: false },
                    title: { display: true, text: 'Số lượng bài đăng theo Tag', color: '#3c5be3', font: { size: 20 } }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { color: '#3c5be3', font: { weight: 'bold' } } },
                    y: { beginAtZero: true, grid: { color: '#e0e7ff' }, ticks: { color: '#3c5be3' } }
                }
            }
        })
    }

    // Bar chart by day in current month
    if (dateChart.value) {
        const now = new Date()
        const year = now.getFullYear()
        const month = now.getMonth()
        const daysInMonth = new Date(year, month + 1, 0).getDate()
        const dayCounts = Array(daysInMonth).fill(0)
        posts.value.forEach(p => {
            if (p.createdAt) {
                const d = new Date(p.createdAt)
                if (d.getFullYear() === year && d.getMonth() === month) {
                    dayCounts[d.getDate() - 1]++
                }
            }
        })
        dateChartInstance = new Chart(dateChart.value, {
            type: 'bar',
            data: {
                labels: Array.from({ length: daysInMonth }, (_, i) => `${i + 1}`),
                datasets: [{
                    label: 'Số lượng bài đăng',
                    data: dayCounts,
                    backgroundColor: 'rgba(60,91,227,0.7)',
                    borderRadius: 12
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false },
                    title: { display: true, text: 'Số lượng bài đăng theo ngày trong tháng', color: '#3c5be3', font: { size: 20 } }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { color: '#3c5be3', font: { weight: 'bold' } } },
                    y: { beginAtZero: true, grid: { color: '#e0e7ff' }, ticks: { color: '#3c5be3' } }
                }
            }
        })
    }
}

onMounted(() => {
    fetchPosts()
})

watch(mode, () => {
    setTimeout(() => renderCharts(), 100)
})
</script>

<style scoped>
.statistic-outer {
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

.statistic-banner-glass {
    position: relative;
    background: rgba(255, 255, 255, 0.18);
    backdrop-filter: blur(12px) saturate(180%);
    -webkit-backdrop-filter: blur(12px) saturate(180%);
    border: 1.5px solid rgba(255, 255, 255, 0.25);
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

.statistic-glass-card {
    max-width: 900px;
    margin: 0 auto 32px auto;
    background: rgba(255, 255, 255, 0.18);
    backdrop-filter: blur(16px) saturate(180%);
    -webkit-backdrop-filter: blur(16px) saturate(180%);
    border-radius: 32px;
    box-shadow: 0 8px 32px 0 rgba(60, 91, 227, 0.12);
    overflow: hidden;
    position: relative;
    padding: 32px 32px 24px 32px;
}

.statistic-title {
    font-family: 'Lora', serif;
    font-size: 2rem;
    font-weight: bold;
    color: #3c5be3;
    margin-bottom: 2px;
}

.toggle-group {
    display: flex;
    justify-content: center;
    gap: 16px;
}

.toggle-btn {
    background: rgba(255, 255, 255, 0.7);
    border: none;
    font-size: 1.1rem;
    color: #3c5be3;
    cursor: pointer;
    border-radius: 16px;
    padding: 8px 24px;
    transition: background 0.2s, color 0.2s;
    box-shadow: 0 2px 8px rgba(60, 91, 227, 0.10);
    font-weight: 600;
}

.toggle-btn.active,
.toggle-btn:hover {
    background: linear-gradient(90deg, #7d5ce9 0%, #3c5be3 100%);
    color: #fff;
}

.chart-container {
    min-height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>
