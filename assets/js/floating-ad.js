// 浮动广告功能
document.addEventListener('DOMContentLoaded', () => {
    // 检测当前页面是否在pages目录下
    const isInPagesDir = window.location.pathname.includes('/pages/');
    
    // 创建浮动广告元素
    function createFloatingAd() {
        const ad = document.createElement('div');
        ad.className = 'floating-ad animate__animated animate__fadeIn';
        ad.innerHTML = `
            <div class="ad-content p-3 bg-white rounded shadow-lg">
                <button type="button" class="btn-close position-absolute top-0 end-0 m-2" aria-label="Close"></button>
                <h5 class="mb-2">限时优惠</h5>
                <p class="mb-2">新用户注册即可获得50元课程优惠券！</p>
                <a href="${isInPagesDir ? 'register.html' : 'pages/register.html'}" class="btn btn-primary btn-sm w-100">立即注册</a>
            </div>
        `;

        // 添加样式
        const style = document.createElement('style');
        style.textContent = `
            .floating-ad {
                position: fixed;
                left: 20px;
                bottom: 20px;
                z-index: 1050;
                max-width: 300px;
                animation-duration: 0.5s;
            }
            .floating-ad.animate__fadeOut {
                animation-duration: 0.3s;
            }
            .ad-content {
                position: relative;
                border: 1px solid var(--border-color);
            }
            .floating-ad img {
                max-width: 100%;
                height: auto;
            }
            
        `;

        document.head.appendChild(style);
        document.body.appendChild(ad);

        // 添加关闭按钮事件
        const closeBtn = ad.querySelector('.btn-close');
        closeBtn.addEventListener('click', () => {
            ad.classList.remove('animate__fadeIn');
            ad.classList.add('animate__fadeOut');
            setTimeout(() => ad.remove(), 300);
            
                // 直接关闭广告，不记录状态
        });

        // 添加拖拽功能
        makeDraggable(ad);
    }

    // 使元素可拖拽
    function makeDraggable(element) {
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        element.style.cursor = 'move';
        element.addEventListener('mousedown', dragMouseDown);

        function dragMouseDown(e) {
            if (e.target.closest('.btn') || e.target.tagName === 'BUTTON') return;
            
            e.preventDefault();
            pos3 = e.clientX;
            pos4 = e.clientY;
            
            // 添加拖拽状态类
            element.classList.add('dragging');
            
            document.addEventListener('mousemove', elementDrag);
            document.addEventListener('mouseup', closeDragElement);
            
            // 优化鼠标事件
            document.body.style.userSelect = 'none';
            document.body.style.cursor = 'grabbing';
        }

        function elementDrag(e) {
            e.preventDefault();
            // 计算鼠标移动距离
            pos1 = pos3 - e.clientX;
            pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;

            const rect = element.getBoundingClientRect();
            let newTop = element.offsetTop - pos2;
            let newLeft = element.offsetLeft - pos1;

            // 添加边界缓冲区
            const buffer = 10;
            const maxTop = window.innerHeight - rect.height - buffer;
            const maxLeft = window.innerWidth - rect.width - buffer;

            // 平滑的边界限制
            newTop = Math.max(buffer, Math.min(maxTop, newTop));
            newLeft = Math.max(buffer, Math.min(maxLeft, newLeft));

            // 使用transform实现更流畅的移动
            element.style.transform = `translate(${newLeft - element.offsetLeft}px, ${newTop - element.offsetTop}px)`;
            
            // 更新实际位置
            requestAnimationFrame(() => {
                element.style.transform = '';
                element.style.top = newTop + 'px';
                element.style.left = newLeft + 'px';
                element.style.bottom = 'auto';
                element.style.right = 'auto';
            });
        }

        function closeDragElement() {
            document.removeEventListener('mousemove', elementDrag);
            document.removeEventListener('mouseup', closeDragElement);
            element.classList.remove('dragging');
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
        }
    }

    // 延迟显示广告
    setTimeout(createFloatingAd, 500);
});