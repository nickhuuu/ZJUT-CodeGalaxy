// 技能数据配置
const skillCategories = {
  前端基础: {
    HTML5: {
      level: 95,
      features: ['Canvas', 'WebGL', 'SVG'],
      interactive: '点击展开Canvas画板互动'
    },
    CSS3: {
      level: 90,
      features: ['动画', '3D变换', 'Flex/Grid布局'],
      interactive: '悬浮触发3D变形动画'
    },
    JavaScript: {
      level: 95,
      features: ['ES6+', '异步编程', '设计模式'],
      interactive: '代码实时运行演示'
    }
  },
  框架技术: {
    React: {
      level: 85,
      features: ['Hooks', 'Redux', '组件设计'],
      interactive: '组件状态实时可视化'
    },
    Vue: {
      level: 80,
      features: ['组件化', '响应式', '状态管理'],
      interactive: '数据流动画展示'
    }
  },
  高级技能: {
    'WebGL/Three.js': {
      level: 85,
      features: ['3D渲染', '粒子系统', '着色器'],
      interactive: '3D场景实时交互'
    }
  }
};

// 性能配置
const performanceConfig = {
  lazyLoad: {
    threshold: 0.1,
    rootMargin: '50px'
  },
  animation: {
    useTransform: true,
    useRequestAnimationFrame: true,
    debounceResize: true
  }
};

// 技能卡片交互类
class SkillCardInteraction {
  constructor(skillName) {
    this.skill = skillName;
    this.canvas = document.querySelector(`[data-skill="${skillName}"] canvas`);
    this.ctx = this.canvas.getContext('2d');
    this.initInteraction();
  }

  initInteraction() {
    switch(this.skill.toLowerCase()) {
      case 'html5':
        this.initCanvasDrawing();
        break;
      case 'css3':
        this.init3DTransform();
        break;
      case 'javascript':
        this.initCodeRunner();
        break;
      case 'webgl/three.js':
        this.init3DScene();
        break;
      default:
        this.initDefaultAnimation();
    }
  }

  initCanvasDrawing() {
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    this.canvas.addEventListener('mousedown', (e) => {
      isDrawing = true;
      [lastX, lastY] = [e.offsetX, e.offsetY];
    });

    this.canvas.addEventListener('mousemove', (e) => {
      if (!isDrawing) return;
      this.ctx.beginPath();
      this.ctx.moveTo(lastX, lastY);
      this.ctx.lineTo(e.offsetX, e.offsetY);
      this.ctx.strokeStyle = '#00ff88';
      this.ctx.lineWidth = 2;
      this.ctx.stroke();
      [lastX, lastY] = [e.offsetX, e.offsetY];
    });

    this.canvas.addEventListener('mouseup', () => isDrawing = false);
    this.canvas.addEventListener('mouseout', () => isDrawing = false);
  }

  init3DTransform() {
    const card = this.canvas.closest('.skill-card');
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale3d(1.05, 1.05, 1.05)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'none';
    });
  }

  initCodeRunner() {
    // 简化版代码运行演示
    const code = 'console.log("Hello World!");';
    this.ctx.font = '14px monospace';
    this.ctx.fillStyle = '#00ff88';
    this.ctx.fillText(code, 10, 20);

    setTimeout(() => {
      this.ctx.fillStyle = '#ffffff';
      this.ctx.fillText('> Hello World!', 10, 40);
    }, 1000);
  }

  init3DScene() {
    // 简化版Three.js场景
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, this.canvas.width / this.canvas.height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: this.canvas });
    
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff88 });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
    
    camera.position.z = 5;
    
    const animate = () => {
      requestAnimationFrame(animate);
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    
    animate();
  }

  initDefaultAnimation() {
    // 默认粒子动画
    const particles = [];
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 2 + 1,
        vx: Math.random() * 2 - 1,
        vy: Math.random() * 2 - 1
      });
    }

    const animate = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = '#00ff88';
        this.ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }
}

// 初始化技能卡片
class SkillCardsManager {
  constructor() {
    this.initObserver();
    this.createSkillCards();
  }

  initObserver() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this.initializeCard(entry.target);
            this.observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: performanceConfig.lazyLoad.threshold,
        rootMargin: performanceConfig.lazyLoad.rootMargin
      }
    );
  }

  createSkillCards() {
    const container = document.querySelector('.skill-tree-3d');
    
    Object.entries(skillCategories).forEach(([category, skills]) => {
      const categoryDiv = document.createElement('div');
      categoryDiv.className = 'skill-category';
      categoryDiv.innerHTML = `<h2>${category}</h2>`;

      Object.entries(skills).forEach(([skillName, skillData]) => {
        const card = this.createSkillCard(skillName, skillData);
        categoryDiv.appendChild(card);
      });

      container.appendChild(categoryDiv);
    });
  }

  createSkillCard(skillName, skillData) {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.setAttribute('data-skill', skillName.toLowerCase());
    
    card.innerHTML = `
      <div class="card-content">
        <canvas class="skill-demo"></canvas>
        <div class="skill-info">
          <h3>${skillName}</h3>
          <div class="skill-bar">
            <div class="progress" style="width: ${skillData.level}%"></div>
          </div>
          <div class="skill-features">
            ${skillData.features.map(feature => 
              `<span class="feature-tag">${feature}</span>`
            ).join('')}
          </div>
        </div>
      </div>
    `;

    this.observer.observe(card);
    return card;
  }

  initializeCard(card) {
    const skillName = card.getAttribute('data-skill');
    const canvas = card.querySelector('canvas');
    
    // 设置canvas尺寸
    const setCanvasSize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      canvas.style.width = canvas.offsetWidth + 'px';
      canvas.style.height = canvas.offsetHeight + 'px';
    };
    
    setCanvasSize();
    new SkillCardInteraction(skillName);

    // 处理窗口调整
    if (performanceConfig.animation.debounceResize) {
      let resizeTimeout;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(setCanvasSize, 250);
      });
    }
  }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
  new SkillCardsManager();
});