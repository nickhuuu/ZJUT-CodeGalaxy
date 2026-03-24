
let scene, camera, renderer;
let particles, geometry, material;
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

// 初始化场景
function init() {
    // 创建场景
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0f0f1a, 0.001);

    // 创建透视相机
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.z = 100;

    // 创建粒子系统
    geometry = new THREE.BufferGeometry();
    const vertices = [];
    const sizes = [];
    const colors = [];

    // 粒子颜色
    const color1 = new THREE.Color(0x4facfe); // 蓝色
    const color2 = new THREE.Color(0x00f2fe); // 青色
    const color3 = new THREE.Color(0x7c3aed); // 紫色

    // 创建3000个粒子
    for (let i = 0; i < 300000; i++) {
        // 随机位置
        const x = Math.random() * 2000 - 1000;
        const y = Math.random() * 2000 - 1000;
        const z = Math.random() * 2000 - 1000;
        vertices.push(x, y, z);

        // 随机大小
        sizes.push(Math.random() * 5 + 1);

        // 随机颜色
        const colorMix = Math.random();
        let finalColor;
        if (colorMix < 0.33) {
            finalColor = color1;
        } else if (colorMix < 0.66) {
            finalColor = color2;
        } else {
            finalColor = color3;
        }

        colors.push(finalColor.r, finalColor.g, finalColor.b);
    }

    // 设置粒子属性
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    // 创建粒子材质
    material = new THREE.PointsMaterial({
        size: 2,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    // 创建粒子系统
    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // 创建渲染器
    renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    // 将渲染器的DOM元素添加到页面
    const container = document.createElement('div');
    container.id = 'bg-animation';
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.zIndex = '-1';
    container.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);
    document.body.insertBefore(container, document.body.firstChild);

    // 添加事件监听
    document.addEventListener('mousemove', onDocumentMouseMove, false);
    window.addEventListener('resize', onWindowResize, false);
}

// 鼠标移动事件处理
function onDocumentMouseMove(event) {
    mouseX = (event.clientX - windowHalfX) * 0.05;
    mouseY = (event.clientY - windowHalfY) * 0.05;
}

// 窗口大小改变事件处理
function onWindowResize() {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// 动画循环
function animate() {
    requestAnimationFrame(animate);
    render();
}

// 渲染场景
function render() {
    // 相机随鼠标移动
    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.position.y += (-mouseY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    // 粒子系统旋转
    particles.rotation.x += 0.0005;
    particles.rotation.y += 0.001;

    // 渲染场景
    renderer.render(scene, camera);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    init();
    animate();
});