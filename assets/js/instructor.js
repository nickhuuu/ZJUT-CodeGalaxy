// 初始化AOS动画库
AOS.init();

// 粒子背景配置
particlesJS('particles-js', {
    particles: {
        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: '#00ffff'
        },
        shape: {
            type: 'circle'
        },
        opacity: {
            value: 0.5,
            random: false
        },
        size: {
            value: 3,
            random: true
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#00ffff',
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true,
                mode: 'grab'
            },
            onclick: {
                enable: true,
                mode: 'push'
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 140,
                line_linked: {
                    opacity: 1
                }
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
});

// Three.js 3D场景初始化
let scene, camera, renderer;
let skillTree, projectWall;

function init3DScene() {
    // 创建场景
    scene = new THREE.Scene();
    
    // 创建相机
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // 创建渲染器
    renderer = new THREE.WebGLRenderer({
        canvas: document.getElementById('heroCanvas'),
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // 添加环境光
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // 添加点光源
    const pointLight = new THREE.PointLight(0x00ffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // 初始化技能树
    initSkillTree();

    // 初始化项目墙
    initProjectWall();

    // 开始动画循环
    animate();
}

function initSkillTree() {
    const skills = [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'JavaScript', level: 95 },
        { name: 'React', level: 85 },
        { name: 'Vue', level: 80 },
        { name: 'Node.js', level: 75 }
    ];

    skillTree = new THREE.Group();

    skills.forEach((skill, index) => {
        const geometry = new THREE.SphereGeometry(0.3, 32, 32);
        const material = new THREE.MeshPhongMaterial({
            color: 0x00ffff,
            emissive: 0x00ffff,
            emissiveIntensity: 0.2
        });
        const sphere = new THREE.Mesh(geometry, material);

        const angle = (index / skills.length) * Math.PI * 2;
        const radius = 2;
        sphere.position.x = Math.cos(angle) * radius;
        sphere.position.y = Math.sin(angle) * radius;

        skillTree.add(sphere);
    });

    scene.add(skillTree);
}

function initProjectWall() {
    const projects = [
        { name: '电商平台', image: 'project1.jpg' },
        { name: '社交应用', image: 'project2.jpg' },
        { name: '数据可视化', image: 'project3.jpg' }
    ];

    projectWall = new THREE.Group();

    projects.forEach((project, index) => {
        const geometry = new THREE.BoxGeometry(1, 1, 0.1);
        const material = new THREE.MeshPhongMaterial({
            color: 0xff00ff,
            emissive: 0xff00ff,
            emissiveIntensity: 0.2
        });
        const cube = new THREE.Mesh(geometry, material);

        cube.position.x = (index - 1) * 2;
        projectWall.add(cube);
    });

    scene.add(projectWall);
}

function animate() {
    requestAnimationFrame(animate);

    // 旋转技能树
    if (skillTree) {
        skillTree.rotation.y += 0.005;
    }

    // 项目墙动画
    if (projectWall) {
        projectWall.children.forEach((cube, index) => {
            cube.rotation.y = Math.sin(Date.now() * 0.001 + index) * 0.2;
        });
    }

    renderer.render(scene, camera);
}

// 窗口大小改变时更新渲染尺寸
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 页面加载完成后初始化3D场景
window.addEventListener('load', init3DScene);

// 文字闪烁效果
const glitchText = document.querySelector('.glitch-text');
setInterval(() => {
    glitchText.style.textShadow = `0 0 ${Math.random() * 10 + 5}px var(--primary-neon)`;
}, 100);

// 表单提交处理
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // 这里添加表单提交逻辑
        alert('消息已发送！我们会尽快回复您。');
        contactForm.reset();
    });
}