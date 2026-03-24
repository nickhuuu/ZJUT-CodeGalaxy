// 三维前端动画课程详情页 JavaScript

// 页面加载完毕后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化粒子背景
    initParticles();
    
    // 初始化Three.js 3D模型展示
    initThreeJS();
    
    // 初始化视频预览
    initVideoPreview();
    
    // 初始化代码编辑器和示例
    initCodeExamples();
    
    // 初始化选项卡功能
    initTabs();
    
    // 初始化倒计时功能
    initCountdown();
    
    // 初始化课程大纲
    initCourseOutline();
    
    // 初始化技能树
    initSkillTree();
    
    // 初始化AOS动画库
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true
    });
});

// 粒子背景初始化
function initParticles() {
    if (typeof particlesJS === 'undefined') return;
    
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 80,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#00f2fe"
            },
            "shape": {
                "type": "circle",
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                },
                "polygon": {
                    "nb_sides": 5
                }
            },
            "opacity": {
                "value": 0.5,
                "random": false,
                "anim": {
                    "enable": false,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": {
                    "enable": false,
                    "speed": 40,
                    "size_min": 0.1,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#4facfe",
                "opacity": 0.4,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 6,
                "direction": "none",
                "random": false,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": false,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "grab"
                },
                "onclick": {
                    "enable": true,
                    "mode": "push"
                },
                "resize": true
            },
            "modes": {
                "grab": {
                    "distance": 140,
                    "line_linked": {
                        "opacity": 1
                    }
                },
                "bubble": {
                    "distance": 400,
                    "size": 40,
                    "duration": 2,
                    "opacity": 8,
                    "speed": 3
                },
                "repulse": {
                    "distance": 200,
                    "duration": 0.4
                },
                "push": {
                    "particles_nb": 4
                },
                "remove": {
                    "particles_nb": 2
                }
            }
        },
        "retina_detect": true
    });
}

// Three.js 3D模型初始化
function initThreeJS() {
    // 检查Three.js是否可用
    if (typeof THREE === 'undefined') return;
    
    const container = document.getElementById('threejs-container');
    if (!container) return;
    
    // 创建场景
    const scene = new THREE.Scene();
    
    // 创建相机
    const camera = new THREE.PerspectiveCamera(
        75, // 视角
        container.clientWidth / container.clientHeight, // 宽高比
        0.1, // 近平面
        1000 // 远平面
    );
    camera.position.z = 5;
    
    // 创建渲染器
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    
    // 添加光源
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0x00f2fe, 1);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);
    
    // 创建基础几何体
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    
    // 创建材质
    const material = new THREE.MeshPhongMaterial({
        color: 0x4facfe,
        wireframe: true,
        wireframeLinewidth: 2,
        emissive: 0x4facfe,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.8
    });
    
    // 创建网格
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
    
    // 动画函数
    function animate() {
        requestAnimationFrame(animate);
        
        // 旋转立方体
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;
        
        renderer.render(scene, camera);
    }
    
    // 响应窗口大小变化
    window.addEventListener('resize', function() {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
    
    // 开始动画
    animate();
}

// 视频预览初始化
function initVideoPreview() {
    const playButton = document.querySelector('.play-button');
    const videoContainer = document.querySelector('.video-container');
    const videoPoster = document.querySelector('.video-poster');
    
    if (!playButton || !videoContainer || !videoPoster) return;
    
    playButton.addEventListener('click', function() {
        // 隐藏海报和播放按钮
        videoPoster.style.display = 'none';
        
        // 如果使用Video.js
        if (typeof videojs !== 'undefined') {
            const videoPlayer = videojs('previewVideo');
            videoPlayer.play();
        } 
        // 如果使用原生视频
        else {
            const video = document.getElementById('previewVideo');
            video.play();
        }
    });
}

// 代码编辑器和示例初始化
function initCodeExamples() {
    // 代码编辑器标签切换
    const codeTabs = document.querySelectorAll('.code-tab');
    const codeEditors = document.querySelectorAll('.code-editor');
    
    if (!codeTabs.length || !codeEditors.length) return;
    
    codeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 获取目标标签
            const target = this.dataset.target;
            
            // 更新活动标签
            codeTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应编辑器
            codeEditors.forEach(editor => {
                editor.style.display = 'none';
                if (editor.id === target) {
                    editor.style.display = 'block';
                }
            });
        });
    });
    
    // 运行代码按钮
    const runCodeBtn = document.getElementById('runCode');
    if (runCodeBtn) {
        runCodeBtn.addEventListener('click', function() {
            // 获取当前活动的代码编辑器
            const activeEditor = document.querySelector('.code-editor:not([style*="display: none"])');
            if (!activeEditor) return;
            
            // 获取结果展示区域
            const resultPreview = document.getElementById('codeResultPreview');
            if (!resultPreview) return;
            
            // 获取代码内容
            const code = activeEditor.textContent || activeEditor.innerText;
            
            // 创建iframe展示结果（安全方式）
            const iframe = document.createElement('iframe');
            iframe.style.width = '100%';
            iframe.style.height = '100%';
            iframe.style.border = 'none';
            
            // 清空之前的内容
            resultPreview.innerHTML = '';
            resultPreview.appendChild(iframe);
            
            // 写入HTML内容
            const doc = iframe.contentDocument || iframe.contentWindow.document;
            doc.open();
            doc.write(code);
            doc.close();
        });
    }
}

// 选项卡功能初始化
function initTabs() {
    const tabHeaders = document.querySelectorAll('.tab-header');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (!tabHeaders.length || !tabContents.length) return;
    
    tabHeaders.forEach(header => {
        header.addEventListener('click', function() {
            // 获取目标内容区
            const target = this.dataset.target;
            
            // 更新活动标签头
            tabHeaders.forEach(h => h.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应内容区
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === target) {
                    content.classList.add('active');
                }
            });
        });
    });
}

// 限时倒计时功能
function initCountdown() {
    const countdownEl = document.querySelector('.countdown-display');
    if (!countdownEl) return;
    
    // 设置倒计时结束时间 - 从当前时间开始72小时
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 72);
    
    // 更新倒计时函数
    function updateCountdown() {
        const now = new Date();
        const diff = endTime - now; // 毫秒差
        
        if (diff <= 0) {
            // 倒计时结束
            countdownEl.innerHTML = '<div class="countdown-item"><div class="countdown-value">0</div><div class="countdown-unit">时</div></div>' +
                                 '<div class="countdown-item"><div class="countdown-value">0</div><div class="countdown-unit">分</div></div>' +
                                 '<div class="countdown-item"><div class="countdown-value">0</div><div class="countdown-unit">秒</div></div>';
            return;
        }
        
        // 计算剩余时间
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // 更新DOM
        countdownEl.innerHTML = `
            <div class="countdown-item">
                <div class="countdown-value">${hours}</div>
                <div class="countdown-unit">时</div>
            </div>
            <div class="countdown-item">
                <div class="countdown-value">${minutes}</div>
                <div class="countdown-unit">分</div>
            </div>
            <div class="countdown-item">
                <div class="countdown-value">${seconds}</div>
                <div class="countdown-unit">秒</div>
            </div>
        `;
    }
    
    // 立即更新一次
    updateCountdown();
    
    // 每秒更新一次
    setInterval(updateCountdown, 1000);
}

// 课程大纲展开/折叠功能
function initCourseOutline() {
    const chapterHeaders = document.querySelectorAll('.chapter-header');
    
    if (!chapterHeaders.length) return;
    
    chapterHeaders.forEach(header => {
        header.addEventListener('click', function() {
            // 获取章节容器
            const chapterItem = this.closest('.chapter-item');
            
            // 切换active类
            chapterItem.classList.toggle('active');
            
            // 切换箭头方向
            const toggleIcon = this.querySelector('.toggle-icon');
            if (toggleIcon) {
                toggleIcon.style.transform = chapterItem.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
            }
        });
    });
    
    // 默认展开第一个章节
    if (chapterHeaders.length > 0) {
        const firstChapter = chapterHeaders[0].closest('.chapter-item');
        if (firstChapter) {
            firstChapter.classList.add('active');
        }
    }
}

// 技能树可视化（使用ECharts）
function initSkillTree() {
    const skillTreeContainer = document.getElementById('skillTreeChart');
    if (!skillTreeContainer || typeof echarts === 'undefined') return;
    
    // 初始化ECharts实例
    const myChart = echarts.init(skillTreeContainer);
    
    // 准备数据
    const data = {
        name: 'Web前端三维动画',
        children: [
            {
                name: '基础知识',
                children: [
                    { name: 'HTML5基础', value: 15 },
                    { name: 'CSS3基础', value: 15 },
                    { name: 'JavaScript基础', value: 20 }
                ]
            },
            {
                name: '2D动画',
                children: [
                    { name: 'CSS3动画', value: 10 },
                    { name: 'SVG动画', value: 12 },
                    { name: 'Canvas 2D API', value: 15 }
                ]
            },
            {
                name: '3D技术',
                children: [
                    { name: 'Three.js基础', value: 25 },
                    { name: 'WebGL着色器', value: 30 },
                    { name: 'CSS 3D变换', value: 15 },
                    { name: '3D模型与纹理', value: 20 }
                ]
            },
            {
                name: '高级技巧',
                children: [
                    { name: '物理引擎集成', value: 25 },
                    { name: '粒子系统', value: 20 },
                    { name: '性能优化', value: 15 },
                    { name: 'AR/VR基础', value: 30 }
                ]
            }
        ]
    };
    
    // 指定图表配置项
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c}学时'
        },
        series: [
            {
                type: 'tree',
                data: [data],
                top: '1%',
                left: '7%',
                bottom: '1%',
                right: '7%',
                symbolSize: 10,
                label: {
                    position: 'left',
                    verticalAlign: 'middle',
                    align: 'right',
                    fontSize: 14,
                    color: '#ffffff'
                },
                leaves: {
                    label: {
                        position: 'right',
                        verticalAlign: 'middle',
                        align: 'left'
                    }
                },
                emphasis: {
                    focus: 'descendant'
                },
                expandAndCollapse: true,
                animationDuration: 550,
                animationDurationUpdate: 750,
                initialTreeDepth: 2,
                lineStyle: {
                    color: '#4facfe',
                    width: 2,
                    curveness: 0.3
                },
                itemStyle: {
                    color: '#00f2fe',
                    borderColor: '#00f2fe'
                }
            }
        ]
    };
    
    // 使用配置项设置图表
    myChart.setOption(option);
    
    // 响应窗口大小变化
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

// CSS 3D变换演示初始化
function initCSS3DDemo() {
    const demoContainer = document.getElementById('css3dDemo');
    if (!demoContainer) return;
    
    // 创建3D立方体
    const cube = document.createElement('div');
    cube.className = 'css3d-cube';
    
    // 添加立方体的六个面
    const sides = ['front', 'back', 'left', 'right', 'top', 'bottom'];
    sides.forEach(side => {
        const face = document.createElement('div');
        face.className = `cube-face cube-face-${side}`;
        face.innerText = side;
        cube.appendChild(face);
    });
    
    // 添加立方体到容器
    demoContainer.appendChild(cube);
    
    // 添加鼠标交互
    let rotateX = 0;
    let rotateY = 0;
    let isDragging = false;
    let lastMouseX, lastMouseY;
    
    demoContainer.addEventListener('mousedown', function(e) {
        isDragging = true;
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    });
    
    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        
        const deltaX = e.clientX - lastMouseX;
        const deltaY = e.clientY - lastMouseY;
        
        rotateY += deltaX * 0.5;
        rotateX -= deltaY * 0.5;
        
        cube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    });
    
    document.addEventListener('mouseup', function() {
        isDragging = false;
    });
} 