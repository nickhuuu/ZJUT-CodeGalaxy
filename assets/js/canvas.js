// Canvas绘制功能
document.addEventListener('DOMContentLoaded', () => {
    // 学习进度环形图
    function drawProgressCircle(canvasId, progress) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 10;

        // 绘制背景圆环
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 10;
        ctx.stroke();

        // 绘制进度圆环
        const startAngle = -Math.PI / 2;
        const endAngle = startAngle + (Math.PI * 2 * progress) / 100;

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.strokeStyle = '#3498db';
        ctx.stroke();

        // 绘制进度文本
        ctx.font = 'bold 24px Arial';
        ctx.fillStyle = '#2c3e50';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${Math.round(progress)}%`, centerX, centerY);
    }

    // 学习时长柱状图
    function drawTimeBarChart(canvasId, data) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const padding = 40;
        const width = canvas.width - padding * 2;
        const height = canvas.height - padding * 2;

        // 清空画布
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 绘制坐标轴
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, canvas.height - padding);
        ctx.lineTo(canvas.width - padding, canvas.height - padding);
        ctx.strokeStyle = '#2c3e50';
        ctx.stroke();

        // 计算柱状图参数
        const barWidth = width / data.length / 2;
        const maxValue = Math.max(...data.map(item => item.value));

        // 绘制柱状图
        data.forEach((item, index) => {
            const x = padding + (width / data.length) * (index + 0.5);
            const barHeight = (height * item.value) / maxValue;
            const y = canvas.height - padding - barHeight;

            // 绘制柱子
            ctx.fillStyle = '#3498db';
            ctx.fillRect(x - barWidth / 2, y, barWidth, barHeight);

            // 绘制标签
            ctx.font = '12px Arial';
            ctx.fillStyle = '#2c3e50';
            ctx.textAlign = 'center';
            ctx.fillText(item.label, x, canvas.height - padding + 15);
            ctx.fillText(item.value + '分钟', x, y - 5);
        });
    }

    // 课程难度雷达图
    function drawRadarChart(canvasId, data) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 30;
        const sides = data.length;
        const angle = (Math.PI * 2) / sides;

        // 绘制背景多边形
        for (let level = 1; level <= 5; level++) {
            const scale = level / 5;
            ctx.beginPath();
            for (let i = 0; i <= sides; i++) {
                const x = centerX + radius * scale * Math.cos(angle * i - Math.PI / 2);
                const y = centerY + radius * scale * Math.sin(angle * i - Math.PI / 2);
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.strokeStyle = '#f0f0f0';
            ctx.stroke();
        }

        // 绘制数据多边形
        ctx.beginPath();
        data.forEach((item, i) => {
            const scale = item.value / 100;
            const x = centerX + radius * scale * Math.cos(angle * i - Math.PI / 2);
            const y = centerY + radius * scale * Math.sin(angle * i - Math.PI / 2);
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        ctx.closePath();
        ctx.fillStyle = 'rgba(52, 152, 219, 0.2)';
        ctx.fill();
        ctx.strokeStyle = '#3498db';
        ctx.stroke();

        // 绘制标签
        ctx.font = '12px Arial';
        ctx.fillStyle = '#2c3e50';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        data.forEach((item, i) => {
            const labelRadius = radius + 20;
            const x = centerX + labelRadius * Math.cos(angle * i - Math.PI / 2);
            const y = centerY + labelRadius * Math.sin(angle * i - Math.PI / 2);
            ctx.fillText(item.label, x, y);
        });
    }

    // 示例数据
    const timeData = [
        { label: '周一', value: 120 },
        { label: '周二', value: 90 },
        { label: '周三', value: 150 },
        { label: '周四', value: 80 },
        { label: '周五', value: 160 },
        { label: '周六', value: 200 },
        { label: '周日', value: 130 }
    ];

    const skillData = [
        { label: 'HTML', value: 90 },
        { label: 'CSS', value: 85 },
        { label: 'JavaScript', value: 75 },
        { label: 'Vue', value: 70 },
        { label: 'React', value: 65 }
    ];

    // 初始化图表
    if (document.getElementById('progressCircle')) {
        drawProgressCircle('progressCircle', 75);
    }
    if (document.getElementById('timeBarChart')) {
        drawTimeBarChart('timeBarChart', timeData);
    }
    if (document.getElementById('skillRadarChart')) {
        drawRadarChart('skillRadarChart', skillData);
    }

    // 窗口大小改变时重绘图表
    window.addEventListener('resize', () => {
        if (document.getElementById('progressCircle')) {
            drawProgressCircle('progressCircle', 75);
        }
        if (document.getElementById('timeBarChart')) {
            drawTimeBarChart('timeBarChart', timeData);
        }
        if (document.getElementById('skillRadarChart')) {
            drawRadarChart('skillRadarChart', skillData);
        }
    });
});