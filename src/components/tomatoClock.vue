<template>
    <div class="PT">
        <h1>🍅 番茄时钟</h1>
        <p class="subtitle">专注 25 分钟 · 休息 5 分钟</p>

        <div class="circle" @click="circleClick">
            <div class="clock">
                <div>{{ displayMinutes }}</div>
                <p>:</p>
                <div>{{ displaySeconds }}</div>
            </div>
            <span class="hint">⏱ 点击设置时间</span>
        </div>

        <div class="btn">
            <button @click="start">▶ 开始</button>
            <button @click="reset">⟳ 重置</button>
        </div>

        <div class="status-area">
            <div class="count">✅ 已完成 <span>{{ cycleCount }}</span> 个周期</div>
            <div class="status">{{ statusText }}</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

// ============================================
// 常量
// ============================================
const WORK_TIME = 25 * 60
const BREAK_TIME = 5 * 60

// ============================================
// 响应式数据（核心）
// ============================================
const totalSeconds = ref(WORK_TIME)
const isRunning = ref(false)
const cycleCount = ref(0)
const statusText = ref('⏳ 休息中...')

// ============================================
// 计算属性（自动格式化 + 自动更新）
// ============================================
const displayMinutes = computed(() => {
    return String(Math.floor(totalSeconds.value / 60)).padStart(2, '0')
})

const displaySeconds = computed(() => {
    return String(totalSeconds.value % 60).padStart(2, '0')
})

const startBtnText = computed(() => {
    return isRunning.value ? '⏸ 暂停' : '▶ 开始'
})

// ============================================
// 定时器
// ============================================
let timer: number | null = null
let breakTimer: number | null = null

// ============================================
// 核心逻辑
// ============================================
function startWork(seconds: number) {
    clearInterval(timer || breakTimer || null || undefined)
    statusText.value = '🍅 工作中...'

    timer = setInterval(() => {
        seconds--
        totalSeconds.value = seconds

        if (seconds <= 0) {
            clearInterval(timer || breakTimer || null || undefined)
            timer = null
            isRunning.value = false
            statusText.value = '🎉 工作完成！休息一下吧 ☕'
            cycleCount.value++
            playBeep()
            startBreak(BREAK_TIME)
        }
    }, 1000)
}

function startBreak(seconds: number) {
    clearInterval(breakTimer || null || undefined)
    statusText.value = '☕ 休息中...'

    breakTimer = setInterval(() => {
        seconds--
        totalSeconds.value = seconds

        if (seconds <= 0) {
            clearInterval(breakTimer || null || undefined)
            breakTimer = null
            statusText.value = '☕ 休息结束！开始工作吧 💪'
            playBeep()

            setTimeout(() => {
                if (!isRunning.value) {
                    statusText.value = '⏳ 休息中...'
                    totalSeconds.value = WORK_TIME
                }
            }, 3000)
        }
    }, 1000)
}

// ============================================
// 事件处理（模板 @click 调用）
// ============================================
function start() {
    if (timer) {
        // 暂停
        clearInterval(timer)
        timer = null
        isRunning.value = false
        statusText.value = '⏸ 已暂停'
        return
    }

    // 开始
    isRunning.value = true
    const current = totalSeconds.value
    if (current <= 0) {
        totalSeconds.value = WORK_TIME
        startWork(WORK_TIME)
    } else {
        startWork(current)
    }
}

function reset() {
    clearInterval(timer || breakTimer || null || undefined)
    clearInterval(breakTimer || null || undefined)
    timer = null
    breakTimer = null
    isRunning.value = false
    statusText.value = '⏳ 休息中...'
    totalSeconds.value = WORK_TIME
}

function circleClick() {
    if (timer || breakTimer || null || undefined) {
        alert('⏳ 计时器运行中，请先暂停或重置！')
        return
    }

    let min = prompt('⏱ 设置分钟：', '25')
    if (min === null) return

    let sec = prompt('⏱ 设置秒数：', '00')
    if (sec === null) return

    const total = (parseInt(min) || 0) * 60 + (parseInt(sec) || 0)
    if (total <= 0) {
        alert('⏱ 时间不能为 0！')
        return
    }

    totalSeconds.value = total
    statusText.value = `⏳ 已设置 ${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

// ============================================
// 键盘快捷键
// ============================================
function handleKeydown(e: KeyboardEvent) {
    if (e.key === ' ' || e.key === 'Space') {
        e.preventDefault()
        start()
    }
    if (e.key === 'r' || e.key === 'R') {
        reset()
    }
}

// ============================================
// 提示音
// ============================================
function playBeep() {
    try {
        const ctx = new window.AudioContext()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.frequency.value = 880
        osc.type = 'sine'
        gain.gain.value = 0.3
        osc.start()
        setTimeout(() => { osc.stop(); ctx.close() }, 300)
    } catch (e) {
        console.log('🔔 时间到！')
    }
}

// ============================================
// 生命周期
// ============================================
onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
    clearInterval(timer || breakTimer || null || undefined)
    clearInterval(breakTimer || null || undefined)
    document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.PT {
    border-radius: 24px;
    background: linear-gradient(145deg, #ff8a5c, #ff6b35);
    width: 340px;
    padding: 30px 20px 35px;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: 0 20px 60px rgba(255, 107, 53, 0.3);
    margin: 0 auto;
}

.PT h1 {
    color: white;
    font-size: 28px;
    letter-spacing: 2px;
    margin-bottom: 4px;
}

.PT .subtitle {
    color: rgba(255, 255, 255, 0.85);
    font-size: 13px;
    margin-bottom: 16px;
}

.circle {
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 6px 0;
    cursor: pointer;
    transition: transform 0.3s;
    border: 4px solid rgba(255, 255, 255, 0.2);
    position: relative;
}

.circle:hover {
    transform: scale(1.03);
}

.circle .hint {
    position: absolute;
    bottom: -28px;
    font-size: 11px;
    color: rgba(255, 255, 255, 0.5);
    letter-spacing: 1px;
    white-space: nowrap;
}

.clock {
    display: flex;
    align-items: center;
    gap: 2px;
}

.clock div {
    width: 60px;
    height: 70px;
    line-height: 70px;
    text-align: center;
    background: rgba(0, 0, 0, 0.2);
    font-size: 42px;
    font-weight: 700;
    color: white;
    border-radius: 12px;
    font-variant-numeric: tabular-nums;
}

.clock p {
    font-size: 36px;
    color: white;
    font-weight: 700;
    padding: 0 4px;
}

.btn {
    margin: 20px 0 12px;
    display: flex;
    gap: 12px;
}

button {
    padding: 12px 28px;
    border: none;
    border-radius: 50px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s;
    background: white;
    color: #ff6b35;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

button:active {
    transform: translateY(0);
}

#reset {
    background: rgba(255, 255, 255, 0.2);
    color: white;
}

#reset:hover {
    background: rgba(255, 255, 255, 0.3);
}

.status-area {
    margin-top: 10px;
    text-align: center;
}

.status-area .count {
    color: rgba(255, 255, 255, 0.85);
    font-size: 14px;
}

.status-area .count span {
    font-weight: 700;
    font-size: 18px;
    color: white;
}

.status {
    color: rgba(255, 255, 255, 0.9);
    font-size: 15px;
    font-weight: 500;
    margin-top: 6px;
    min-height: 28px;
}
</style>