<template>
    <main>
        <h1>{{ title }}</h1>
        <p class="title">欢迎来到 {{ title }}</p>
        <div class="clock">
            <div class="hour" ref="hourRef"></div>
            <div class="minute" ref="minuteRef"></div>
            <div class="second" ref="secondRef"></div>
        </div>
        <div class="time">现在是：{{ currentTime }}</div> <!-- 当前时间 -->
    </main>
    <footer>
        <p>网站创建时间：{{ createWebTime }}</p>
    </footer>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
// 定义时分秒针的引用
const hourRef = ref<HTMLElement | null>(null)
const minuteRef = ref<HTMLElement | null>(null)
const secondRef = ref<HTMLElement | null>(null)

const title = ref<string>('BugLife');
const data = 1786782935098;//当前网站首次创建的时间
const createWebTime = new Date(data).toLocaleString();

const [initialTime] = getCurrentTime();
let currentTime = ref<string>(initialTime as string);

let timer: number | null = null;


function getCurrentTime(): (string | number)[] {
    const date = new Date();
    //获取年月日
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    //获取时分秒
    const hour = date.getHours();
    const minute = date.getMinutes();
    const second = date.getSeconds();
    //格式化时分秒
    const formattedHour = hour < 10 ? '0' + hour : hour;
    const formattedMinute = minute < 10 ? '0' + minute : minute;
    const formattedSecond = second < 10 ? '0' + second : second;
    // 格式化时间
    const formattedTime = `${year}年${month}月${day}日 ${formattedHour}:${formattedMinute}:${formattedSecond}`;
    return [formattedTime, hour, minute, second];
}
function getAngle(h: number, m: number, s: number) {
    const hourAngle = h * 30 + m / 2;
    const minuteAngle = m * 6;
    const secondAngle = s * 6;
    return [hourAngle, minuteAngle, secondAngle];
}
function rotateClock() {
    const hour = hourRef.value as HTMLElement
    const minute = minuteRef.value as HTMLElement
    const second = secondRef.value as HTMLElement
    //获取当前时间
    const [formattedTime, hourNum, minuteNum, secondNum] = getCurrentTime();
    //计算时分秒的角度
    const [hourAngle, minuteAngle, secondAngle] = getAngle(hourNum as number, minuteNum as number, secondNum as number);
    //设置时分秒的角度
    hour.style.transform = `rotate(${hourAngle}deg)`;
    minute.style.transform = `rotate(${minuteAngle}deg)`;
    second.style.transform = `rotate(${secondAngle}deg)`;
}
// 组件挂载时启动定时器
onMounted(() => {
    //初始化时分秒针
    rotateClock();
    timer = setInterval(() => {
        const [formattedTime] = getCurrentTime();
        if (formattedTime !== undefined) {
            currentTime.value = formattedTime as string;
            //更新时分秒针的角度
            rotateClock();
        }
    }, 1000);
})
// 组件卸载时清除定时器
onUnmounted(() => {

    if (timer !== null) {
        clearInterval(timer)
        timer = null;
        currentTime.value = '';
    }
})
</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

h1 {
    color: rgb(80, 80, 80);
}

main {
    margin: 20px auto;
    width: 100%;
    border: 2px solid #e9ecef;
    border-radius: 12px;
    padding: 20px;
    height: calc(100vh - 150px);
}

.clock {
    position: relative;
    background: url(@/assets/img/clock.jpg) no-repeat center center;
    /* 背景图片不重复，居中显示，等比例缩放 */
    background-size: cover;
    /* 背景图片等比例缩放，填充整个元素 */
    width: 300px;
    height: 300px;
    margin: 0 auto;
}

.hour {
    position: absolute;
    left: 50%;
    width: 15px;
    height: 300px;
    margin-left: -7.5px;
    background: url(@/assets/img/hour.png) no-repeat center center;
    background-size: cover;
}

.minute {
    position: absolute;
    left: 50%;
    width: 15px;
    height: 300px;
    margin-left: -7.5px;
    background: url(@/assets/img/minute.png) no-repeat center center;
    background-size: cover;
}

.second {
    position: absolute;
    left: 50%;
    width: 15px;
    height: 300px;
    margin-left: -7.5px;
    background: url(@/assets/img/second.png) no-repeat center center;
    background-size: cover;
}

.time {
    width: 100%;
    text-align: center;
    font-size: 18px;
}
.hour,
.minute {
    transition: transform 0.3s ease;
}
footer{
    text-align: center;
    font-size: 14px;
    color: rgb(80, 80, 80);
    margin-top: 20px;
}
</style>
