document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarBrand = document.querySelector('.navbar-brand');
    const sections = document.querySelectorAll('section[id]');
    
    // 滚动时导航栏变化
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // 导航栏背景变化
        if (scrollPosition > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // 滚动监测高亮对应菜单项
        if (sections.length > 0) {
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + sectionId) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
    });
    
    // Logo点击波纹效果
    navbarBrand.addEventListener('click', function(e) {
        // 移除之前的波纹效果
        this.classList.remove('ripple');
        
        // 触发回流以重新应用动画
        void this.offsetWidth;
        
        // 添加波纹效果类
        this.classList.add('ripple');
    });
    
    // 检查用户登录状态并切换UI
    function checkLoginStatus() {
        // 从localStorage或cookie中获取登录状态
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const authButtonsContainer = document.querySelector('.auth-buttons');
        
        if (isLoggedIn && authButtonsContainer) {
            // 用户已登录，显示头像和下拉菜单
            const hasUnreadMessages = localStorage.getItem('hasUnreadMessages') === 'true';
            const userName = localStorage.getItem('userName') || '用户';
            
            // 检测当前页面是否在pages目录下，用于正确设置链接路径
            const isInPagesDir = window.location.pathname.includes('/pages/');
            const personalCenterPath = isInPagesDir ? 'personal-center.html' : 'pages/personal-center.html';
            const learningPathPath = isInPagesDir ? 'learning-path.html' : 'pages/learning-path.html';
            
            // 获取用户头像路径
            const avatarPath = isInPagesDir ? '../assets/images/user-avatar.jpg' : 'assets/images/user-avatar.jpg';
            
            // 移除登录注册按钮，显示用户头像和下拉菜单
            authButtonsContainer.innerHTML = `
                <div class="user-avatar-wrapper">
                    <div class="user-avatar">
                        <img src="${avatarPath}" alt="用户头像">
                        ${hasUnreadMessages ? '<span class="notification-badge"></span>' : ''}
                    </div>
                    <div class="user-dropdown">
                        <div class="dropdown-item user-info">
                            <i class="fas fa-user-circle"></i> 欢迎，${userName}
                        </div>
                        <div class="dropdown-divider"></div>
                        <a href="${personalCenterPath}" class="dropdown-item">
                            <i class="fas fa-user"></i> 个人中心
                        </a>
                        <a href="${learningPathPath}" class="dropdown-item">
                            <i class="fas fa-book"></i> 学习记录
                        </a>
                        <a href="#" class="dropdown-item">
                            <i class="fas fa-bell"></i> 消息通知
                            ${hasUnreadMessages ? '<span class="ms-2 badge bg-danger rounded-pill">新</span>' : ''}
                        </a>
                        <div class="dropdown-divider"></div>
                        <a href="#" class="dropdown-item">
                            <i class="fas fa-cog"></i> 设置
                        </a>
                        <a href="#" class="dropdown-item" id="logoutBtn">
                            <i class="fas fa-sign-out-alt"></i> 退出登录
                        </a>
                    </div>
                </div>
            `;
            
            // 为用户头像添加点击事件，显示/隐藏下拉菜单
            const userAvatar = authButtonsContainer.querySelector('.user-avatar');
            const userDropdown = authButtonsContainer.querySelector('.user-dropdown');
            
            userAvatar.addEventListener('click', function(e) {
                e.stopPropagation();
                userDropdown.classList.toggle('show');
            });
            
            // 点击页面其他地方关闭下拉菜单
            document.addEventListener('click', function() {
                userDropdown.classList.remove('show');
            });
            
            // 防止点击下拉菜单内部时关闭菜单
            userDropdown.addEventListener('click', function(e) {
                e.stopPropagation();
            });
            
            // 为退出登录按钮添加事件监听
            document.getElementById('logoutBtn').addEventListener('click', function(e) {
                e.preventDefault();
                // 清除登录状态和相关信息
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('hasUnreadMessages');
                localStorage.removeItem('userName');
                // 刷新页面以更新UI
                window.location.reload();
            });
        } else if (authButtonsContainer) {
            // 用户未登录，显示登录注册按钮
            // 检测当前页面是否在pages目录下
            const isInPagesDir = window.location.pathname.includes('/pages/');
            const loginPath = isInPagesDir ? 'login.html' : 'pages/login.html';
            const registerPath = isInPagesDir ? 'register.html' : 'pages/register.html';
            
            authButtonsContainer.innerHTML = `
                <a href="${loginPath}" class="btn btn-login">登录</a>
                <a href="${registerPath}" class="btn btn-register">注册</a>
            `;
        }
    }
    
    // 检查登录状态
    checkLoginStatus();
    
    // 简单登录模拟（仅用于演示）
    window.simulateLogin = function() {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('hasUnreadMessages', 'true');
        localStorage.setItem('userName', '测试用户');
        checkLoginStatus();
    };
    
    // 为所有导航链接添加过渡动画
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 链接点击波纹效果
            const ripple = document.createElement('span');
            ripple.classList.add('nav-ripple');
            this.appendChild(ripple);
            
            const rect = this.getBoundingClientRect();
            ripple.style.left = `${e.clientX - rect.left}px`;
            ripple.style.top = `${e.clientY - rect.top}px`;
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});