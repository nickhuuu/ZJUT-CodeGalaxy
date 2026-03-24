// 初始化AOS动画库
AOS.init();

// DOM元素
const chatSidebar = document.getElementById('chatSidebar');
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const promptChips = document.getElementById('promptChips');
const newChatBtn = document.getElementById('newChatBtn');

// 侧边栏切换（移动端）
document.querySelector('.toggle-sidebar')?.addEventListener('click', () => {
    chatSidebar.classList.add('show');
});

document.querySelector('.toggle-sidebar-btn')?.addEventListener('click', () => {
    chatSidebar.classList.remove('show');
});

// 文本区域自动调整高度
messageInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight < 150 ? this.scrollHeight : 150) + 'px';
});

// 发送消息
function sendMessage() {
    const messageText = messageInput.value.trim();
    if (messageText === '') return;

    // 添加用户消息
    addUserMessage(messageText);
    
    // 清空输入框并调整高度
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    // 显示AI正在输入状态
    showTypingIndicator();
    
    // 模拟AI响应（实际项目中会调用API）
    setTimeout(() => {
        removeTypingIndicator();
        addAIResponse(getAIResponse(messageText));
    }, 1500);
}

// 添加用户消息到聊天区域
function addUserMessage(text) {
    const currentTime = new Date();
    const timeString = currentTime.getHours() + ':' + 
                      (currentTime.getMinutes() < 10 ? '0' : '') + currentTime.getMinutes();
    
    const messageHTML = `
        <div class="message-row user-message animate__animated animate__fadeInUp">
            <div class="message-content">
                <div class="message-text">${text}</div>
                <div class="message-time">${timeString}</div>
            </div>
            <div class="message-avatar">
                <img src="../assets/images/user-avatar.jpg" alt="用户头像">
            </div>
        </div>
    `;
    
    chatMessages.insertAdjacentHTML('beforeend', messageHTML);
    scrollToBottom();
}

// 添加AI回复到聊天区域
function addAIResponse(text) {
    const currentTime = new Date();
    const timeString = currentTime.getHours() + ':' + 
                      (currentTime.getMinutes() < 10 ? '0' : '') + currentTime.getMinutes();
    
    const messageHTML = `
        <div class="message-row ai-message animate__animated animate__fadeInUp">
            <div class="message-avatar">
                <div class="ai-message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
            </div>
            <div class="message-content">
                <div class="message-text">${text}</div>
                <div class="message-time">${timeString}</div>
            </div>
        </div>
    `;
    
    chatMessages.insertAdjacentHTML('beforeend', messageHTML);
    scrollToBottom();
    
    // 代码高亮处理
    Prism.highlightAll();
    
    // 添加代码块复制按钮
    addCodeCopyButtons();
}

// 显示AI正在输入指示器
function showTypingIndicator() {
    const typingHTML = `
        <div class="message-row ai-message typing-message animate__animated animate__fadeIn" id="typingIndicator">
            <div class="message-avatar">
                <div class="ai-message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
            </div>
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.insertAdjacentHTML('beforeend', typingHTML);
    scrollToBottom();
}

// 移除AI正在输入指示器
function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// 滚动到聊天区域底部
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 添加代码块复制按钮
function addCodeCopyButtons() {
    document.querySelectorAll('pre:not(.code-header-added)').forEach(pre => {
        pre.classList.add('code-header-added');
        
        // 获取代码语言
        const codeElement = pre.querySelector('code');
        const codeClass = codeElement ? codeElement.className : '';
        const langMatch = codeClass.match(/language-(\w+)/);
        const language = langMatch ? langMatch[1] : 'code';
        
        // 创建头部
        const header = document.createElement('div');
        header.className = 'code-header';
        header.innerHTML = `
            <span>${language}</span>
            <button class="copy-btn" title="复制代码">
                <i class="fas fa-copy"></i>复制
            </button>
        `;
        
        // 添加头部
        pre.insertBefore(header, pre.firstChild);
        
        // 添加复制功能
        const copyBtn = header.querySelector('.copy-btn');
        copyBtn.addEventListener('click', () => {
            const code = pre.querySelector('code').innerText;
            navigator.clipboard.writeText(code).then(() => {
                copyBtn.innerHTML = '<i class="fas fa-check"></i>已复制';
                setTimeout(() => {
                    copyBtn.innerHTML = '<i class="fas fa-copy"></i>复制';
                }, 2000);
            });
        });
    });
}

// 处理Enter键发送消息
messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// 发送按钮点击事件
sendBtn.addEventListener('click', sendMessage);

// 推荐问题标签点击事件
document.querySelectorAll('.prompt-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        const promptText = chip.getAttribute('data-prompt');
        messageInput.value = promptText;
        sendMessage();
    });
});

// 新建会话按钮点击事件
newChatBtn.addEventListener('click', () => {
    // 清空聊天区域，只保留欢迎消息
    const welcomeContainer = document.querySelector('.welcome-container');
    chatMessages.innerHTML = '';
    chatMessages.appendChild(welcomeContainer);
    
    // 添加新会话到侧边栏（实际项目中应与后端交互）
    addNewChatToSidebar();
});

// 添加新会话到侧边栏
function addNewChatToSidebar() {
    const currentDate = new Date();
    const dateString = currentDate.getFullYear() + '-' + 
                      (currentDate.getMonth() + 1) + '-' + 
                      currentDate.getDate();
    
    const newChatHTML = `
        <div class="chat-item active">
            <div>
                <div class="chat-item-title">新会话</div>
                <div class="chat-date">${dateString}</div>
            </div>
            <button class="favorite-btn">
                <i class="far fa-star"></i>
            </button>
        </div>
    `;
    
    // 移除其他会话的活动状态
    document.querySelectorAll('.chat-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 添加新会话
    const chatHistory = document.getElementById('chatHistory');
    chatHistory.insertAdjacentHTML('afterbegin', newChatHTML);
    
    // 添加收藏按钮事件
    const newFavoriteBtn = chatHistory.querySelector('.chat-item:first-child .favorite-btn');
    newFavoriteBtn.addEventListener('click', toggleFavorite);
}

// 收藏按钮事件
function toggleFavorite(e) {
    e.stopPropagation();
    const btn = e.currentTarget;
    btn.classList.toggle('active');
    
    if (btn.classList.contains('active')) {
        btn.innerHTML = '<i class="fas fa-star"></i>';
    } else {
        btn.innerHTML = '<i class="far fa-star"></i>';
    }
}

// 为已有的收藏按钮添加事件
document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', toggleFavorite);
});

// 会话项点击事件
document.querySelectorAll('.chat-item').forEach(item => {
    item.addEventListener('click', () => {
        // 移除其他会话的活动状态
        document.querySelectorAll('.chat-item').forEach(i => {
            i.classList.remove('active');
        });
        
        // 激活当前会话
        item.classList.add('active');
        
        // 这里应该加载对应会话的历史记录（实际项目中）
        // loadChatHistory(chatId);
    });
});

// 初始化粒子效果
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
            value: '#00f2fe'
        },
        shape: {
            type: 'circle'
        },
        opacity: {
            value: 0.5,
            random: true
        },
        size: {
            value: 3,
            random: true
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#00f2fe',
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: true,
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

// 初始化3D背景
function init3DBackground() {
    const canvas = document.getElementById('bg-canvas');
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 30;

    // 添加环境光
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    // 添加点光源
    const pointLight = new THREE.PointLight(0x00f2fe, 1);
    pointLight.position.set(0, 0, 30);
    scene.add(pointLight);

    // 创建几何体
    const particles = new THREE.Group();
    const particleCount = 200;
    const geometry = new THREE.IcosahedronGeometry(0.2, 0);
    const material = new THREE.MeshPhongMaterial({
        color: 0x00f2fe,
        emissive: 0x00f2fe,
        emissiveIntensity: 0.5,
        specular: 0xffffff,
        shininess: 100
    });

    // 创建粒子
    for (let i = 0; i < particleCount; i++) {
        const particle = new THREE.Mesh(geometry, material);
        particle.position.x = (Math.random() - 0.5) * 60;
        particle.position.y = (Math.random() - 0.5) * 60;
        particle.position.z = (Math.random() - 0.5) * 60;
        particle.rotation.x = Math.random() * Math.PI;
        particle.rotation.y = Math.random() * Math.PI;
        
        // 随机大小
        const scale = Math.random() * 0.5 + 0.2;
        particle.scale.set(scale, scale, scale);
        
        // 存储动画参数
        particle.userData = {
            speed: Math.random() * 0.01 + 0.005,
            rotationSpeed: Math.random() * 0.01 + 0.005,
            direction: new THREE.Vector3(
                (Math.random() - 0.5) * 0.02,
                (Math.random() - 0.5) * 0.02,
                (Math.random() - 0.5) * 0.02
            )
        };
        
        particles.add(particle);
    }
    
    scene.add(particles);

    // 动画循环
    function animate() {
        requestAnimationFrame(animate);
        
        // 旋转整个粒子组
        particles.rotation.y += 0.001;
        particles.rotation.x += 0.0005;
        
        // 移动单个粒子
        particles.children.forEach(particle => {
            particle.rotation.x += particle.userData.rotationSpeed;
            particle.rotation.y += particle.userData.rotationSpeed;
            
            particle.position.x += particle.userData.direction.x;
            particle.position.y += particle.userData.direction.y;
            particle.position.z += particle.userData.direction.z;
            
            // 边界检查和反弹
            if (Math.abs(particle.position.x) > 30) {
                particle.userData.direction.x *= -1;
            }
            if (Math.abs(particle.position.y) > 30) {
                particle.userData.direction.y *= -1;
            }
            if (Math.abs(particle.position.z) > 30) {
                particle.userData.direction.z *= -1;
            }
        });
        
        renderer.render(scene, camera);
    }

    // 窗口大小改变时调整尺寸
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    animate();
}

// 页面加载完成后初始化3D背景
window.addEventListener('load', init3DBackground);

// 模拟AI响应（实际项目中会调用API）
function getAIResponse(question) {
    // 简单的关键字匹配示例，实际项目中应使用更复杂的逻辑或AI API
    if (question.includes('Python') && question.includes('Java')) {
        return `
            <p>Python和Java是两种广泛使用的编程语言，它们有以下主要区别：</p>
            
            <h4>语法与设计理念</h4>
            <ul>
                <li><strong>Python</strong>：注重简洁易读，使用缩进表示代码块，语法简单直观</li>
                <li><strong>Java</strong>：使用花括号表示代码块，语法较为严格，需要显式声明变量类型</li>
            </ul>
            
            <h4>执行方式</h4>
            <ul>
                <li><strong>Python</strong>：解释型语言，代码直接解释执行</li>
                <li><strong>Java</strong>：编译为字节码后在JVM上运行</li>
            </ul>
            
            <h4>类型系统</h4>
            <ul>
                <li><strong>Python</strong>：动态类型，变量类型在运行时确定</li>
                <li><strong>Java</strong>：静态类型，变量类型在编译时确定</li>
            </ul>
            
            <h4>应用领域</h4>
            <ul>
                <li><strong>Python</strong>：数据分析、机器学习、Web开发、自动化脚本</li>
                <li><strong>Java</strong>：企业级应用、Android开发、大型系统开发</li>
            </ul>
            
            <p>如果您想了解更多关于这两种语言的信息，可以查看我们的<a href="courses.html?category=programming-languages">编程语言比较课程</a>。</p>
        `;
    } else if (question.includes('数据结构') || question.includes('算法')) {
        return `
            <p>学习数据结构与算法是编程能力提升的关键步骤，以下是我的建议：</p>
            
            <h4>1. 学习基础数据结构</h4>
            <ul>
                <li>数组和字符串</li>
                <li>链表（单链表、双链表）</li>
                <li>栈和队列</li>
                <li>树（二叉树、BST、AVL树、红黑树）</li>
                <li>图（有向图、无向图）</li>
                <li>哈希表</li>
            </ul>
            
            <h4>2. 掌握基本算法</h4>
            <ul>
                <li>排序算法（冒泡、选择、插入、归并、快速排序）</li>
                <li>搜索算法（二分搜索、深度优先、广度优先）</li>
                <li>递归与动态规划</li>
                <li>贪心算法</li>
            </ul>
            
            <h4>3. 实践与练习</h4>
            <ul>
                <li>通过编程题实践（LeetCode、CodeForces等平台）</li>
                <li>参加编程竞赛</li>
                <li>分析现实问题并应用算法解决</li>
            </ul>
            
            <p>我们平台提供了<a href="learning-path.html?path=algorithms">数据结构与算法学习路径</a>，从基础到高级，系统地指导您学习这一领域。</p>
            
            <pre><code class="language-python"># 快速排序算法示例
def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

# 使用示例
arr = [3, 6, 8, 10, 1, 2, 1]
sorted_arr = quick_sort(arr)
print(sorted_arr)  # 输出: [1, 1, 2, 3, 6, 8, 10]</code></pre>
        `;
    } else if (question.includes('Web') && (question.includes('开发') || question.includes('学习路径'))) {
        return `
            <p>以下是适合初学者的Web开发学习路径：</p>
            
            <h4>第一阶段：前端基础（3-4个月）</h4>
            <ol>
                <li><strong>HTML5 & CSS3</strong>：网页结构与样式基础</li>
                <li><strong>JavaScript基础</strong>：变量、数据类型、函数、对象</li>
                <li><strong>DOM操作</strong>：选择器、事件、操作元素</li>
                <li><strong>响应式设计</strong>：媒体查询、Flexbox、Grid布局</li>
                <li><strong>CSS框架</strong>：Bootstrap或Tailwind CSS</li>
            </ol>
            
            <h4>第二阶段：前端进阶（2-3个月）</h4>
            <ol>
                <li><strong>JavaScript高级特性</strong>：ES6+语法、异步编程</li>
                <li><strong>前端框架</strong>：React或Vue.js</li>
                <li><strong>状态管理</strong>：Redux或Vuex</li>
                <li><strong>API交互</strong>：Fetch API、Axios</li>
            </ol>
            
            <h4>第三阶段：后端入门（3个月）</h4>
            <ol>
                <li><strong>后端语言</strong>：Node.js、Python或Java</li>
                <li><strong>Web服务器</strong>：Express.js、Django或Spring Boot</li>
                <li><strong>数据库</strong>：SQL基础、MongoDB</li>
                <li><strong>API设计</strong>：RESTful API原则</li>
            </ol>
            
            <h4>第四阶段：全栈项目（1-2个月）</h4>
            <ol>
                <li><strong>全栈应用</strong>：结合前后端技术构建完整应用</li>
                <li><strong>部署</strong>：Heroku、Netlify、AWS等平台</li>
                <li><strong>CI/CD</strong>：自动化测试与部署流程</li>
            </ol>
            
            <p>我们平台提供了<a href="courses.html?category=web-development">完整的Web开发课程</a>，从入门到精通，并有<a href="learning-path.html?path=web-fullstack">Web全栈开发学习路径</a>可供参考。</p>
        `;
    } else if (question.includes('编码效率')) {
        return `
            <p>提高编码效率的几种方法：</p>
            
            <h4>1. 使用高效的开发工具</h4>
            <ul>
                <li><strong>集成开发环境(IDE)</strong>：使用功能丰富的IDE，如VS Code、IntelliJ IDEA、PyCharm等</li>
                <li><strong>快捷键</strong>：学习并使用常用快捷键，减少鼠标操作</li>
                <li><strong>代码片段</strong>：创建常用代码片段，快速插入</li>
                <li><strong>代码生成工具</strong>：使用各类代码生成工具减少重复性工作</li>
            </ul>
            
            <h4>2. 优化编码习惯</h4>
            <ul>
                <li><strong>有规划地编码</strong>：先思考架构和算法，再开始编码</li>
                <li><strong>模块化开发</strong>：将大问题分解为小模块独立解决</li>
                <li><strong>遵循编码规范</strong>：保持代码风格一致，提高可读性</li>
                <li><strong>编写可测试的代码</strong>：便于调试和维护</li>
            </ul>
            
            <h4>3. 利用现有资源</h4>
            <ul>
                <li><strong>使用第三方库</strong>：不要重复造轮子，利用成熟的开源库</li>
                <li><strong>代码复用</strong>：创建可重用的组件和函数</li>
                <li><strong>版本控制</strong>：熟练使用Git等版本控制系统</li>
            </ul>
            
            <h4>4. 持续学习与实践</h4>
            <ul>
                <li><strong>学习新技术</strong>：了解行业最新工具和技术</li>
                <li><strong>参与开源项目</strong>：从优秀的代码库中学习</li>
                <li><strong>代码审查</strong>：接受并给予代码反馈，相互学习</li>
            </ul>
            
            <p>我们的<a href="courses.html?category=productivity">开发效率提升</a>课程提供了更多实用技巧和工具推荐。</p>
        `;
    } else if (question.includes('前端') && question.includes('课程')) {
        return `
            <p>基于您的需求，以下是几门适合学习的前端课程推荐：</p>
            
            <h4>初学者课程</h4>
            <ul>
                <li><a href="detail.html?course=html-css-basics">HTML5与CSS3基础</a> - 学习网页结构和样式的基础知识</li>
                <li><a href="detail.html?course=javascript-fundamentals">JavaScript基础入门</a> - 掌握前端交互必备的编程语言</li>
                <li><a href="detail.html?course=responsive-web-design">响应式网页设计</a> - 学习创建适配各种设备的网页</li>
            </ul>
            
            <h4>进阶课程</h4>
            <ul>
                <li><a href="detail.html?course=advanced-javascript">JavaScript高级编程</a> - 深入学习ES6+、异步编程等内容</li>
                <li><a href="detail.html?course=react-basics">React框架入门</a> - 学习当前最流行的前端框架之一</li>
                <li><a href="detail.html?course=vue-basics">Vue.js开发实战</a> - 掌握简洁高效的渐进式框架</li>
            </ul>
            
            <h4>专项技能课程</h4>
            <ul>
                <li><a href="detail.html?course=css-animations">CSS动画与特效</a> - 学习创建吸引人的网页动画</li>
                <li><a href="detail.html?course=web-performance">Web性能优化</a> - 提高网站加载速度和用户体验</li>
                <li><a href="detail.html?course=frontend-testing">前端测试实践</a> - 学习前端自动化测试技术</li>
            </ul>
            
            <p>此外，您还可以查看我们的<a href="learning-path.html?path=frontend">前端开发学习路径</a>，获取系统性的学习指导。如需个性化推荐，请提供您的具体兴趣和技术基础。</p>
        `;
    } else {
        // 通用回复
        return `
            <p>感谢您的提问。我是浙江工业大学编程教学平台的AI助教，可以帮助您解答编程学习中的问题。</p>
            
            <p>您可以向我询问：</p>
            <ul>
                <li>编程语言相关问题（如Python、Java、C++等）</li>
                <li>算法与数据结构问题</li>
                <li>Web开发、移动开发等领域问题</li>
                <li>学习路径规划与课程推荐</li>
                <li>编程项目指导</li>
            </ul>
            
            <p>如需更具体的帮助，请提供更详细的问题描述，这样我才能为您提供更准确的解答。</p>
            
            <p>您还可以浏览我们的<a href="courses.html">课程列表</a>和<a href="learning-path.html">学习路径</a>，找到适合您的学习内容。</p>
        `;
    }
} 