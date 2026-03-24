// 学习路径页面交互逻辑

// 关卡数据
const levels = [
    { 
        id: 1, 
        title: 'HTML基础', 
        status: 'completed', 
        description: '掌握HTML5核心标签和语义化编程，学习表单处理、多媒体元素和Web存储等现代特性。',
        requiredExp: 50 
    },
    { 
        id: 2, 
        title: 'CSS布局', 
        status: 'completed', 
        description: '深入学习Flexbox和Grid布局系统，掌握响应式设计原理和动画效果制作。',
        requiredExp: 100 
    },
    { 
        id: 3, 
        title: 'JavaScript入门', 
        status: 'in-progress', 
        description: '学习ES6+语法特性，掌握DOM操作、事件处理和异步编程基础知识。',
        requiredExp: 150 
    },
    { 
        id: 4, 
        title: '响应式设计', 
        status: 'locked', 
        description: '使用媒体查询和移动优先策略，创建适配各种设备的现代化网页布局。',
        requiredExp: 200 
    },
    { 
        id: 5, 
        title: '前端框架', 
        status: 'locked', 
        description: '学习主流前端框架（React/Vue），理解组件化开发和状态管理概念。',
        requiredExp: 250 
    },
    { 
        id: 6, 
        title: '项目实战', 
        status: 'locked', 
        description: '整合所学知识，完成完整的前端项目开发，包括性能优化和部署上线。',
        requiredExp: 300 
    }
];

// 成就数据
const achievements = [
    { id: 1, name: 'HTML大师', status: 'in-progress', icon: 'fas fa-code', rarity: 'rare' },
    { id: 2, name: 'CSS艺术家', status: 'in-progress', icon: 'fas fa-paint-brush', rarity: 'rare' },
    { id: 3, name: 'JS忍者', status: 'unlocked', icon: 'fas fa-bolt', rarity: 'rare' },
    { id: 4, name: '响应式专家', status: 'locked', icon: 'fas fa-mobile-alt', rarity: 'common' },
    { id: 5, name: '框架高手', status: 'locked', icon: 'fas fa-rocket', rarity: 'rare' },
    { id: 6, name: '全栈开发者', status: 'locked', icon: 'fas fa-laptop-code', rarity: 'epic' }
];

// 用户数据
const userData = {
    level: 1,
    exp: 120,
    nextLevelExp: 200
};

// 初始化页面
function initPage() {
    renderLevelMap();
    renderAchievements();
    updateProgressPanel();
    setupHammerEvents();
}

// 渲染关卡地图
function renderLevelMap() {
    const levelMap = document.querySelector('.level-map');
    levelMap.innerHTML = '';

    levels.forEach(level => {
        const levelNode = document.createElement('div');
        levelNode.className = `level-node ${level.status}`;
        
        levelNode.innerHTML = `
            <div class="level-number-badge">${level.id}</div>
            <h4 class="level-title">${level.title}</h4>
            <div class="level-description">${level.description}</div>
            <p class="level-status">${getStatusText(level.status)}</p>
        `;

        if (level.status === 'locked') {
            levelNode.addEventListener('click', () => showLockedToast(level));
        } else {
            levelNode.addEventListener('click', () => startLevel(level.id));
        }

        levelMap.appendChild(levelNode);
    });
}

// 渲染成就徽章
function renderAchievements() {
    const badgeContainer = document.querySelector('.badge-container');
    badgeContainer.innerHTML = '';

    // 创建徽章详情弹窗和遮罩
    if (!document.querySelector('.badge-detail-modal')) {
        const modalHtml = `
            <div class="badge-detail-overlay"></div>
            <div class="badge-detail-modal">
                <div class="badge-detail-content"></div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }

    achievements.forEach(achievement => {
        const badgeItem = document.createElement('div');
        badgeItem.className = 'badge-item';
        
        badgeItem.innerHTML = `
            <div class="badge-icon ${achievement.status} ${achievement.rarity}">
                <i class="${achievement.icon}"></i>
            </div>
            <span class="badge-name">${achievement.name}</span>
        `;

        if (achievement.status !== 'locked') {
            badgeItem.addEventListener('click', () => showAchievementDetail(achievement));
        }

        badgeContainer.appendChild(badgeItem);
    });
}

// 更新进度面板
function updateProgressPanel() {
    document.querySelector('.level-number').textContent = userData.level;
    document.querySelector('.current-exp').textContent = userData.exp;
    document.querySelector('.next-level-exp').textContent = userData.nextLevelExp;
    
    const progressPercent = (userData.exp / userData.nextLevelExp) * 100;
    document.querySelector('.progress-bar').style.width = `${progressPercent}%`;
}

// 设置手势滑动事件
function setupHammerEvents() {
    const levelMapContainer = document.querySelector('.level-map-container');
    const hammer = new Hammer(levelMapContainer);

    hammer.get('pan').set({ direction: Hammer.DIRECTION_HORIZONTAL });
    hammer.on('pan', (e) => {
        levelMapContainer.scrollLeft -= e.deltaX;
    });
}

// 获取状态文本
function getStatusText(status) {
    switch (status) {
        case 'completed': return '已完成';
        case 'in-progress': return '进行中';
        case 'locked': return '未解锁';
        default: return '';
    }
}

// 显示锁定提示
function showLockedToast(level) {
    // 这里可以添加Toast提示实现
    alert(`需要${level.requiredExp}经验值才能解锁此关卡！`);
}

// 显示成就详情
function showAchievementDetail(achievement) {
    const modal = document.querySelector('.badge-detail-modal');
    const overlay = document.querySelector('.badge-detail-overlay');
    const content = modal.querySelector('.badge-detail-content');

    // 设置徽章详情内容
    content.innerHTML = `
        <div class="badge-icon ${achievement.status} ${achievement.rarity}" style="margin: 0 auto 20px;">
            <i class="${achievement.icon}"></i>
        </div>
        <h3 style="text-align: center; color: #4a6baf; margin-bottom: 15px;">${achievement.name}</h3>
        <p style="text-align: center; color: #666;">
            ${achievement.status === 'in-progress' ? '已解锁！' : '正在进行中...'}
        </p>
    `;

    // 显示弹窗和遮罩
    modal.classList.add('show');
    overlay.classList.add('show');

    // 点击遮罩关闭弹窗
    const closeModal = () => {
        modal.classList.remove('show');
        overlay.classList.remove('show');
        overlay.removeEventListener('click', closeModal);
    };

    overlay.addEventListener('click', closeModal);
}

// 开始关卡
function startLevel(levelId) {
    // 这里可以添加跳转到对应课程页面的逻辑
    alert(`开始学习关卡 ${levelId}`);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initPage);