document.addEventListener('DOMContentLoaded', function() {
    // 初始化AOS动画库
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });
    
    // 代码和预览切换
    const btnViewCode = document.getElementById('btn-view-code');
    const btnViewDemo = document.getElementById('btn-view-demo');
    const codeView = document.getElementById('code-view');
    const demoPreview = document.getElementById('demo-preview');
    
    btnViewCode.addEventListener('click', function() {
        btnViewCode.classList.add('active');
        btnViewDemo.classList.remove('active');
        codeView.classList.add('active');
        demoPreview.classList.remove('active');
    });
    
    btnViewDemo.addEventListener('click', function() {
        btnViewDemo.classList.add('active');
        btnViewCode.classList.remove('active');
        demoPreview.classList.add('active');
        codeView.classList.remove('active');
        
        // 更新预览内容
        updatePreview();
    });
    
    // 代码标签切换
    const codeTabs = document.querySelectorAll('.code-tab');
    const codePanels = document.querySelectorAll('.code-panel');
    
    codeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 移除所有标签的激活状态
            codeTabs.forEach(t => t.classList.remove('active'));
            // 激活当前标签
            this.classList.add('active');
            
            // 隐藏所有内容面板
            codePanels.forEach(panel => panel.classList.remove('active'));
            // 显示对应的内容面板
            const tabName = this.getAttribute('data-tab');
            document.getElementById(tabName + '-panel').classList.add('active');
        });
    });
    
    // 案例列表点击事件
    const demoItems = document.querySelectorAll('.demo-item');
    
    demoItems.forEach(item => {
        item.addEventListener('click', function() {
            // 移除所有案例项的激活状态
            demoItems.forEach(i => i.classList.remove('active'));
            // 激活当前案例项
            this.classList.add('active');
            
            // 获取案例ID
            const demoId = this.getAttribute('data-demo');
            // 加载对应的案例数据
            loadDemo(demoId);
        });
    });
    
    // 加载案例数据
    function loadDemo(demoId) {
        // 这里应该从服务器获取数据，为简化起见，我们使用前端预定义的演示数据
        const demoData = getDemoData(demoId);
        
        // 更新标题和描述
        document.getElementById('demo-title').textContent = demoData.title;
        document.getElementById('demo-description').innerHTML = demoData.description;
        
        // 更新代码内容
        document.getElementById('html-panel').innerHTML = 
            '<code class="language-html">' + escapeHtml(demoData.html) + '</code>';
        document.getElementById('css-panel').innerHTML = 
            '<code class="language-css">' + escapeHtml(demoData.css) + '</code>';
        document.getElementById('js-panel').innerHTML = 
            '<code class="language-javascript">' + escapeHtml(demoData.js) + '</code>';
        
        // 重新高亮代码
        Prism.highlightAll();
        
        // 如果当前在预览模式，更新预览
        if (demoPreview.classList.contains('active')) {
            updatePreview();
        }
    }
    
    // 更新预览
    function updatePreview() {
        const iframe = document.getElementById('preview-iframe');
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        
        // 获取当前激活的演示项
        const activeDemo = document.querySelector('.demo-item.active');
        const demoId = activeDemo ? activeDemo.getAttribute('data-demo') : '3d-card';
        const demoData = getDemoData(demoId);
        
        // 构建完整的HTML页面
        const html = `
            <!DOCTYPE html>
            <html lang="zh-CN">
            <head>
                <meta charset="UTF-8">
                <style>${demoData.css}</style>
            </head>
            <body>
                ${demoData.html}
                <script>${demoData.js}</script>
            </body>
            </html>
        `;
        
        // 清空并重写iframe内容
        iframeDoc.open();
        iframeDoc.write(html);
        iframeDoc.close();
    }
    
    // HTML转义函数
    function escapeHtml(html) {
        return html
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
    
    // 预定义的演示数据
    function getDemoData(demoId) {
        const demos = {
            // 3D翻转卡片
            '3d-card': {
                title: '3D翻转卡片',
                description: '这是一个使用CSS 3D变换实现的翻转卡片效果。当用户悬停在卡片上时，卡片会沿Y轴旋转180度，展示卡片的背面。这种效果常用于产品展示、信息卡片等交互场景。实现这个效果主要用到了CSS的<code>transform-style: preserve-3d</code>、<code>perspective</code>和<code>transform: rotateY()</code>属性。',
                html: `<!-- 3D翻转卡片 -->
<div class="flip-card">
  <div class="flip-card-inner">
    <div class="flip-card-front">
      <h3>悬停查看卡片背面</h3>
      <p>前端3D效果演示</p>
    </div>
    <div class="flip-card-back">
      <h3>CSS 3D变换</h3>
      <p>使用transform属性创建3D效果</p>
    </div>
  </div>
</div>`,
                css: `/* 3D翻转卡片样式 */
.flip-card {
  width: 300px;
  height: 200px;
  perspective: 1000px; /* 3D效果的视角距离 */
  margin: 0 auto;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.8s;
  transform-style: preserve-3d;
}

.flip-card:hover .flip-card-inner {
  transform: rotateY(180deg);
}

.flip-card-front, .flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
}

.flip-card-front {
  background: linear-gradient(135deg, #00f2fe, #4facfe);
  color: #fff;
}

.flip-card-back {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  color: #fff;
  transform: rotateY(180deg);
}`,
                js: `// 此效果不需要JavaScript`
            },
            
            // 3D立方体
            '3d-cube': {
                title: 'CSS 3D立方体',
                description: '这个效果展示了如何使用CSS 3D变换创建一个旋转的立方体。立方体的每个面都是一个独立的元素，通过<code>transform</code>属性定位到立方体的对应位置。整个立方体可以通过CSS动画在三维空间中旋转，展示3D效果。这种技术可用于创建有创意的导航、产品展示或交互式元素。',
                html: `<!-- 3D立方体 -->
<div class="cube-container">
  <div class="cube">
    <div class="cube-face cube-face-front">前面</div>
    <div class="cube-face cube-face-back">后面</div>
    <div class="cube-face cube-face-right">右面</div>
    <div class="cube-face cube-face-left">左面</div>
    <div class="cube-face cube-face-top">上面</div>
    <div class="cube-face cube-face-bottom">下面</div>
  </div>
</div>`,
                css: `/* 3D立方体样式 */
.cube-container {
  width: 200px;
  height: 200px;
  margin: 0 auto;
  perspective: 1000px;
}

.cube {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  animation: cube-rotate 10s infinite linear;
}

.cube-face {
  position: absolute;
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.cube-face-front {
  background: rgba(90, 90, 255, 0.7);
  transform: translateZ(100px);
}

.cube-face-back {
  background: rgba(255, 90, 90, 0.7);
  transform: rotateY(180deg) translateZ(100px);
}

.cube-face-right {
  background: rgba(90, 255, 90, 0.7);
  transform: rotateY(90deg) translateZ(100px);
}

.cube-face-left {
  background: rgba(255, 255, 90, 0.7);
  transform: rotateY(-90deg) translateZ(100px);
}

.cube-face-top {
  background: rgba(255, 90, 255, 0.7);
  transform: rotateX(90deg) translateZ(100px);
}

.cube-face-bottom {
  background: rgba(90, 255, 255, 0.7);
  transform: rotateX(-90deg) translateZ(100px);
}

@keyframes cube-rotate {
  0% {
    transform: rotateX(0deg) rotateY(0deg);
  }
  100% {
    transform: rotateX(360deg) rotateY(360deg);
  }
}`,
                js: `// 此效果不需要JavaScript`
            },
            
            // 视差滚动效果
            'parallax': {
                title: '视差滚动效果',
                description: '视差滚动是一种网页设计技术，当用户滚动页面时，前景内容的移动速度与背景内容不同，创造出一种深度错觉。这种效果可以增强用户体验，使网页更具吸引力和互动性。此示例通过CSS和少量JavaScript实现基本的视差效果，适用于标题、图像和其他页面元素。',
                html: `<div class="parallax-container">
  <div class="parallax-background"></div>
  <div class="parallax-content">
    <h2 class="parallax-title">视差滚动效果</h2>
    <p class="parallax-text">滚动页面查看视差效果</p>
  </div>
</div>
<div class="content-section">
  <p>向上滚动查看视差滚动效果</p>
  <p>视差滚动可以创造出引人入胜的网页体验</p>
</div>`,
                css: `/* 视差滚动样式 */
.parallax-container {
  height: 300px;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.parallax-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('https://images.unsplash.com/photo-1519681393784-d120267933ba');
  background-size: cover;
  background-position: center;
  transform: translateZ(0);
  will-change: transform;
}

.parallax-content {
  position: relative;
  z-index: 1;
  text-align: center;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.parallax-title {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.parallax-text {
  font-size: 1.2rem;
}

.content-section {
  height: 600px;
  background-color: white;
  padding: 2rem;
  text-align: center;
  color: #333;
}

.content-section p {
  margin: 1rem 0;
  font-size: 1.2rem;
}`,
                js: `// 视差滚动效果
window.addEventListener('scroll', function() {
  const parallaxBg = document.querySelector('.parallax-background');
  // 滚动时移动背景，创造视差效果
  const scrollValue = window.scrollY;
  parallaxBg.style.transform = 'translateY(' + scrollValue * 0.9 + 'px)';
});`
            },
            
            // 粒子动画
            'particle': {
                title: '粒子动画效果',
                description: '粒子动画是一种流行的视觉效果，通过创建和移动大量小粒子来形成动态的视觉体验。这个例子展示了一个简单的粒子系统，使用Canvas API绘制和动画多个粒子。这种效果常用于网站背景、交互式元素或创意项目中，可以增强页面的视觉吸引力。',
                html: `<canvas id="particleCanvas"></canvas>
<div class="overlay-text">
  <h2>粒子动画效果</h2>
  <p>使用Canvas创建的动态粒子系统</p>
</div>`,
                css: `/* 粒子动画样式 */
body, html { 
  margin: 0; 
  padding: 0; 
  overflow: hidden;
  height: 100%;
}

#particleCanvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #111;
}

.overlay-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  pointer-events: none;
}

.overlay-text h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.overlay-text p {
  font-size: 1.2rem;
}`,
                js: `// 粒子动画效果
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

// 设置Canvas尺寸为窗口大小
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// 粒子数组
const particles = [];
const particleCount = 100;

// 粒子类
class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 5 + 1;
    this.speedX = Math.random() * 3 - 1.5;
    this.speedY = Math.random() * 3 - 1.5;
    this.color = \`hsl(\${Math.random() * 60 + 180}, 100%, 50%)\`;
  }
  
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    
    // 边界检查
    if (this.x > canvas.width || this.x < 0) {
      this.speedX = -this.speedX;
    }
    if (this.y > canvas.height || this.y < 0) {
      this.speedY = -this.speedY;
    }
  }
  
  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// 创建粒子
for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

// 动画循环
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
  }
  
  requestAnimationFrame(animate);
}

animate();

// 窗口大小改变时调整Canvas尺寸
window.addEventListener('resize', function() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});`
            }
        };
        
        // 默认返回3D卡片示例，如果找不到请求的演示
        return demos[demoId] || demos['3d-card'];
    }
    
    // 加载默认案例
    loadDemo('3d-card');
    updatePreview();
}); 