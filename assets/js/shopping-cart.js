/**
 * 购物车功能实现
 * 实现拖拽式购物车，支持课程添加、修改、删除等功能
 */

document.addEventListener('DOMContentLoaded', function() {
    // 初始化购物车数据
    let cartData = {
        items: [],
        total: 0,
        position: { left: 30, bottom: 30 }  // 默认位置
    };

    // 尝试从localStorage加载购物车数据
    try {
        const savedCart = localStorage.getItem('cart-data');
        if (savedCart) {
            const parsedCart = JSON.parse(savedCart);
            // 确保items是数组
            if (Array.isArray(parsedCart.items)) {
                cartData.items = parsedCart.items;
            } else {
                cartData.items = [];
            }
            // 保留其他属性
            if (parsedCart.total) cartData.total = parsedCart.total;
            if (parsedCart.position) cartData.position = parsedCart.position;
        }
    } catch (e) {
        console.error('Error loading cart data:', e);
        cartData.items = [];
    }

    // 获取课程数据 - 从页面DOM元素获取
    function extractCoursesFromDOM() {
        const courseCards = document.querySelectorAll('.course-card');
        const extractedCourses = [];
        
        courseCards.forEach(card => {
            const title = card.querySelector('.course-title').textContent.trim();
            const iconElement = card.querySelector('.course-icon i');
            const icon = iconElement ? iconElement.className : 'fas fa-book';
            const levelElement = card.querySelector('.course-level');
            const level = levelElement ? levelElement.textContent.trim() : '初级';
            
            // 生成ID
            const id = title.toLowerCase().replace(/\s+/g, '-');
            
            // 设置默认价格 (根据难度调整)
            let price = 299;
            if (level.includes('中级')) price = 399;
            if (level.includes('高级')) price = 499;
            
            // 添加到课程列表
            extractedCourses.push({
                id: id,
                title: title,
                price: price,
                image: `../assets/images/courses/${id}.jpg`,
                level: level,
                icon: icon
            });
            
            // 保存ID到卡片元素
            card.dataset.courseId = id;
        });
        
        return extractedCourses;
    }
    
    // 获取课程数据
    const courses = extractCoursesFromDOM();

    // 创建购物车DOM元素
    function createCartElements() {
        console.log('Creating cart elements...'); // 添加调试信息
        
        // 检查是否已存在购物车元素
        let cartIcon = document.querySelector('.cart-icon-wrapper');
        let cartPanel = document.querySelector('.cart-panel');
        let notification = document.querySelector('.cart-notification');
        
        // 如果已存在，先移除
        if (cartIcon) cartIcon.remove();
        if (cartPanel) cartPanel.remove();
        if (notification) notification.remove();
        
        // 1. 创建购物车图标
        cartIcon = document.createElement('div');
        cartIcon.className = 'cart-icon-wrapper';
        cartIcon.innerHTML = `
            <div class="cart-icon">
                <i class="fas fa-shopping-cart"></i>
            </div>
            <div class="cart-badge">0</div>
        `;
        document.body.appendChild(cartIcon);
        
        console.log('Cart icon created:', cartIcon); // 添加调试信息

        // 2. 创建购物车面板
        cartPanel = document.createElement('div');
        cartPanel.className = 'cart-panel';
        cartPanel.innerHTML = `
            <div class="cart-header">
                <div class="cart-title">
                    <i class="fas fa-shopping-cart"></i>
                    <span>购物车</span>
                </div>
                <button class="cart-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="cart-items-container">
                <div class="cart-empty">
                    <i class="fas fa-shopping-basket"></i>
                    <p>购物车空空如也，快去添加课程吧！</p>
                </div>
            </div>
            <div class="cart-footer">
                <div class="cart-total">
                    <span class="total-label">总计</span>
                    <span class="total-value">¥0</span>
                </div>
                <div class="cart-actions">
                    <button class="btn-clear">
                        <i class="fas fa-trash-alt"></i> 清空
                    </button>
                    <button class="btn-checkout">
                        <i class="fas fa-check"></i> 去结算
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(cartPanel);
        
        console.log('Cart panel created:', cartPanel); // 添加调试信息

        // 3. 创建通知元素
        notification = document.createElement('div');
        notification.className = 'cart-notification';
        document.body.appendChild(notification);
        
        console.log('Cart notification created:', notification); // 添加调试信息

        return {
            cartIcon,
            cartPanel,
            notification
        };
    }

    // 为课程卡片添加购物车按钮和拖拽功能
    function enhanceCourseCards() {
        const courseCards = document.querySelectorAll('.course-card');
        
        courseCards.forEach(card => {
            // 1. 提取课程信息
            const title = card.querySelector('.course-title').textContent;
            const iconElement = card.querySelector('.course-icon i');
            const iconClass = iconElement ? iconElement.className : 'fas fa-book';
            
            // 找到课程ID，如果没有给定，则生成一个基于标题的ID
            let courseId = card.dataset.courseId;
            if (!courseId) {
                const courseTitle = card.querySelector('.course-title').textContent.trim();
                courseId = courseTitle.toLowerCase().replace(/\s+/g, '-');
                card.dataset.courseId = courseId;
            }
            
            // 2. 添加购物车和学习按钮容器
            const btnContainer = document.createElement('div');
            btnContainer.className = 'card-actions';
            
            // 3. 获取现有的学习按钮（如果存在）
            const existingBtnContainer = card.querySelector('.card-actions');
            if (existingBtnContainer) {
                // 如果已存在按钮容器，则不再添加
                return;
            }
            
            const existingBtn = card.querySelector('.btn-enroll');
            if (existingBtn && !existingBtn.parentElement.classList.contains('card-actions')) {
                // 记录原始按钮的链接和内容
                const href = existingBtn.href || (existingBtn.tagName === 'A' ? existingBtn.getAttribute('href') : `detail.html?course=${courseId}`);
                const btnText = existingBtn.innerHTML;
                
                // 移除原有按钮
                existingBtn.remove();
                
                // 4. 创建新的按钮组
                btnContainer.innerHTML = `
                    <button class="btn-add-to-cart" data-course-id="${courseId}">
                        <i class="fas fa-cart-plus"></i> 拖动加入购物车
                    </button>
                    <a href="${href}" class="btn btn-enroll">${btnText || '<i class="fas fa-graduation-cap"></i> 开始学习'}</a>
                `;
            } else {
                // 4. 创建新的按钮组
                btnContainer.innerHTML = `
                    <button class="btn-add-to-cart" data-course-id="${courseId}">
                        <i class="fas fa-cart-plus"></i> 拖动加入购物车
                    </button>
                    <a href="detail.html?course=${courseId}" class="btn btn-enroll">
                        <i class="fas fa-graduation-cap"></i> 开始学习
                    </a>
                `;
            }
            
            // 5. 添加到卡片
            card.appendChild(btnContainer);
            
            // 6. 添加拖拽属性
            card.setAttribute('draggable', true);
            card.dataset.courseId = courseId;
        });
    }

    // 初始化购物车交互
    function initCartInteractions(elements) {
        const { cartIcon, cartPanel, notification } = elements;
        
        // 1. 购物车图标点击事件
        cartIcon.addEventListener('click', function(e) {
            // 避免因为拖拽误触发点击
            if (this.classList.contains('dragging')) return;
            
            cartPanel.classList.toggle('show');
        });
        
        // 2. 关闭购物车面板
        cartPanel.querySelector('.cart-close').addEventListener('click', function() {
            cartPanel.classList.remove('show');
        });
        
        // 3. 清空购物车
        cartPanel.querySelector('.btn-clear').addEventListener('click', function() {
            if (cartData.items.length === 0) return;
            
            if (confirm('确定要清空购物车吗？')) {
                cartData.items = [];
                updateCart();
                showNotification('购物车已清空');
            }
        });
        
        // 4. 去结算
        cartPanel.querySelector('.btn-checkout').addEventListener('click', function() {
            if (cartData.items.length === 0) {
                showNotification('购物车为空，请先添加课程');
                return;
            }
            
            // 存储购物车数据
            localStorage.setItem('checkout-items', JSON.stringify(cartData.items));
            
            // 跳转到结算页面
            window.location.href = 'checkout.html';
        });
        
        // 点击页面其他区域关闭购物车
        document.addEventListener('click', function(e) {
            if (!cartPanel.contains(e.target) && !cartIcon.contains(e.target) && 
                !e.target.closest('.btn-add-to-cart')) {
                cartPanel.classList.remove('show');
            }
        });
        
        // 购物车数据变更时更新localStorage
        window.addEventListener('beforeunload', function() {
            // 保存当前购物车数据
            localStorage.setItem('cart-data', JSON.stringify(cartData));
        });
    }

    // 初始化拖拽功能
    function initDragAndDrop(elements) {
        const { cartIcon } = elements;
        
        // 1. 购物车图标拖拽
        makeDraggable(cartIcon);
        
        // 2. 课程卡片拖拽到购物车
        const courseCards = document.querySelectorAll('.course-card');
        console.log('Found course cards for drag and drop:', courseCards.length); // 添加调试信息
        
        courseCards.forEach(card => {
            // 确保卡片有ID
            if (!card.dataset.courseId) {
                const title = card.querySelector('.course-title')?.textContent.trim() || '未知课程';
                const id = title.toLowerCase().replace(/\s+/g, '-');
                card.dataset.courseId = id;
                console.log('Added missing course ID to card:', id); // 添加调试信息
            }
            
            card.addEventListener('dragstart', function(e) {
                console.log('Drag started for card:', this.dataset.courseId); // 添加调试信息
                
                // 确保courseId存在
                if (!this.dataset.courseId) {
                    console.error('No course ID found on card during dragstart');
                    return;
                }
                
                // 设置拖拽数据 - 使用多种格式确保兼容性
                e.dataTransfer.setData('text/plain', this.dataset.courseId);
                e.dataTransfer.setData('application/json', JSON.stringify({courseId: this.dataset.courseId}));
                
                // 设置拖拽效果
                e.dataTransfer.effectAllowed = 'copy';
                
                this.classList.add('dragging');
                
                // 创建半透明拖拽反馈
                const feedback = document.createElement('div');
                feedback.className = 'drag-feedback';
                feedback.textContent = '拖动至购物车添加';
                document.body.appendChild(feedback);
                
                // 跟随鼠标移动
                const moveHandler = function(e) {
                    feedback.style.left = (e.clientX + 10) + 'px';
                    feedback.style.top = (e.clientY + 10) + 'px';
                };
                
                document.addEventListener('dragover', moveHandler);
                
                // 拖拽结束后移除反馈
                document.addEventListener('dragend', function() {
                    if (feedback.parentNode) {
                        feedback.parentNode.removeChild(feedback);
                    }
                    document.removeEventListener('dragover', moveHandler);
                }, { once: true });
            });
            
            card.addEventListener('dragend', function() {
                this.classList.remove('dragging');
            });
        });
        
        // 购物车接收拖拽
        cartIcon.addEventListener('dragover', function(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
            this.classList.add('drag-over');
        });
        
        cartIcon.addEventListener('dragleave', function() {
            this.classList.remove('drag-over');
        });
        
        cartIcon.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            
            // 尝试多种方式获取课程ID
            let courseId = e.dataTransfer.getData('text/plain');
            console.log('Dropped course ID (text/plain):', courseId);
            
            if (!courseId) {
                try {
                    const jsonData = e.dataTransfer.getData('application/json');
                    if (jsonData) {
                        const data = JSON.parse(jsonData);
                        courseId = data.courseId;
                        console.log('Dropped course ID (application/json):', courseId);
                    }
                } catch (err) {
                    console.error('Error parsing JSON data:', err);
                }
            }
            
            if (courseId) {
                const courseCard = document.querySelector(`.course-card[data-course-id="${courseId}"]`);
                if (courseCard) {
                    console.log('Found course card for dropped item:', courseId);
                    addToCart(courseId, courseCard);
                } else {
                    console.error('Course card not found for dropped item:', courseId);
                    // 即使找不到卡片，也尝试添加课程
                    addToCart(courseId);
                }
            } else {
                console.error('No course ID found in drop event');
            }
        });
        
        // 添加直接点击购物车图标添加测试商品的功能
        cartIcon.addEventListener('dblclick', function() {
            console.log('Cart icon double-clicked, adding test item...');
            const courseCards = document.querySelectorAll('.course-card');
            if (courseCards.length > 0) {
                const testCard = courseCards[0];
                const testId = testCard.dataset.courseId;
                console.log('Test card ID:', testId);
                addToCart(testId, testCard);
            }
        });
    }

    // 使元素可拖拽
    function makeDraggable(element) {
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        
        element.addEventListener('mousedown', dragMouseDown);
        
        function dragMouseDown(e) {
            // 忽略按钮点击
            if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;
            
            e.preventDefault();
            pos3 = e.clientX;
            pos4 = e.clientY;
            
            element.classList.add('dragging');
            
            document.addEventListener('mousemove', elementDrag);
            document.addEventListener('mouseup', closeDragElement);
        }
        
        function elementDrag(e) {
            e.preventDefault();
            
            pos1 = pos3 - e.clientX;
            pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;
            
            // 计算新位置
            const rect = element.getBoundingClientRect();
            let newTop = element.offsetTop - pos2;
            let newLeft = element.offsetLeft - pos1;
            
            // 边界限制
            const margin = 10;
            const maxTop = window.innerHeight - rect.height - margin;
            const maxLeft = window.innerWidth - rect.width - margin;
            
            newTop = Math.max(margin, Math.min(maxTop, newTop));
            newLeft = Math.max(margin, Math.min(maxLeft, newLeft));
            
            // 更新元素位置
            element.style.top = newTop + 'px';
            element.style.left = newLeft + 'px';
            element.style.bottom = 'auto';
            element.style.right = 'auto';
            
            // 更新购物车位置数据
            cartData.position = {
                top: newTop,
                left: newLeft
            };
        }
        
        function closeDragElement() {
            element.classList.remove('dragging');
            document.removeEventListener('mousemove', elementDrag);
            document.removeEventListener('mouseup', closeDragElement);
            
            // 保存位置到localStorage
            localStorage.setItem('cart-position', JSON.stringify(cartData.position));
        }
    }

    // 根据ID获取课程信息
    function getCourseById(courseId) {
        console.log('getCourseById called with:', courseId); // 添加调试信息
        
        // 先从课程数据中查找
        const course = courses.find(c => c.id === courseId);
        if (course) {
            console.log('Course found in courses array:', course); // 添加调试信息
            return course;
        }
        
        console.log('Course not found in courses array, searching in DOM...'); // 添加调试信息
        
        // 如果没找到，则从DOM中查找
        const courseCard = document.querySelector(`.course-card[data-course-id="${courseId}"]`);
        if (!courseCard) {
            console.error('Course card not found in DOM for ID:', courseId); // 添加调试信息
            return null;
        }
        
        console.log('Course card found in DOM:', courseCard); // 添加调试信息
        
        // 从卡片提取信息
        const title = courseCard.querySelector('.course-title')?.textContent.trim() || '未知课程';
        const iconElement = courseCard.querySelector('.course-icon i');
        const icon = iconElement ? iconElement.className : 'fas fa-book';
        const levelElement = courseCard.querySelector('.course-level');
        const level = levelElement ? levelElement.textContent.trim() : '初级';
        
        // 设置默认价格 (根据难度调整)
        let price = 299;
        if (level.includes('中级')) price = 399;
        if (level.includes('高级')) price = 499;
        
        const extractedCourse = {
            id: courseId,
            title: title,
            price: price,
            image: `../assets/images/courses/${courseId}.jpg`,
            level: level,
            icon: icon
        };
        
        console.log('Extracted course from DOM:', extractedCourse); // 添加调试信息
        
        return extractedCourse;
    }

    // 添加到购物车
    function addToCart(courseId, sourceElement = null) {
        console.log('addToCart called with:', courseId); // 添加调试信息
        
        // 确保cartData.items是数组
        if (!Array.isArray(cartData.items)) {
            console.error('cartData.items is not an array, resetting...');
            cartData.items = [];
        }
        
        // 查找课程数据
        const course = getCourseById(courseId);
        if (!course) {
            console.error('Course not found:', courseId);
            return;
        }
        
        console.log('Course found:', course); // 添加调试信息
        
        // 检查是否已在购物车中
        const existingItem = cartData.items.find(item => item.id === courseId);
        
        if (existingItem) {
            // 已存在，增加数量
            existingItem.quantity += 1;
            showNotification(`增加了 1 个 "${course.title}"`);
        } else {
            // 新增商品
            cartData.items.push({
                id: course.id,
                title: course.title,
                price: course.price,
                image: course.image || `../assets/images/courses/default.jpg`,
                quantity: 1,
                icon: course.icon
            });
            showNotification(`"${course.title}" 已拖动加入购物车`);
        }
        
        console.log('Cart after update:', cartData.items); // 添加调试信息
        
        // 更新购物车显示
        updateCart();
        
        // 添加飞入动画效果
        if (sourceElement) {
            createFlyToCartAnimation(sourceElement, courseId);
        }
        
        // 保存到localStorage
        localStorage.setItem('cart-data', JSON.stringify(cartData));
        
        // 强制更新购物车徽章
        const cartBadge = document.querySelector('.cart-badge');
        if (cartBadge) {
            const totalQuantity = cartData.items.reduce((sum, item) => sum + item.quantity, 0);
            cartBadge.textContent = totalQuantity;
            console.log('Forced badge update:', totalQuantity);
        }
    }

    // 创建飞入购物车动画
    function createFlyToCartAnimation(targetElement, courseId) {
        // 查找课程元素
        let sourceElement;
        if (targetElement.classList.contains('course-card')) {
            sourceElement = targetElement;
        } else {
            sourceElement = document.querySelector(`.course-card[data-course-id="${courseId}"]`);
        }
        
        if (!sourceElement) return;
        
        // 获取购物车图标位置
        const cartIcon = document.querySelector('.cart-icon-wrapper');
        const cartRect = cartIcon.getBoundingClientRect();
        const sourceRect = sourceElement.getBoundingClientRect();
        
        // 创建飞行元素
        const flyElement = document.createElement('div');
        flyElement.className = 'flying-item';
        
        // 使用课程图标作为飞行元素
        const iconElement = sourceElement.querySelector('.course-icon i');
        const icon = iconElement ? iconElement.className : 'fas fa-book';
        flyElement.innerHTML = `<i class="${icon}" style="font-size: 24px; color: #00f2fe;"></i>`;
        
        // 设置初始位置
        flyElement.style.left = sourceRect.left + sourceRect.width / 2 + 'px';
        flyElement.style.top = sourceRect.top + sourceRect.height / 2 + 'px';
        
        // 计算终点位置（相对于起点的偏移）
        const endX = cartRect.left + cartRect.width / 2 - (sourceRect.left + sourceRect.width / 2);
        const endY = cartRect.top + cartRect.height / 2 - (sourceRect.top + sourceRect.height / 2);
        
        // 设置CSS变量用于动画
        flyElement.style.setProperty('--end-x', endX + 'px');
        flyElement.style.setProperty('--end-y', endY + 'px');
        
        // 添加到文档
        document.body.appendChild(flyElement);
        
        // 动画完成后移除元素
        flyElement.addEventListener('animationend', function() {
            if (flyElement.parentNode) {
                flyElement.parentNode.removeChild(flyElement);
            }
        });
    }

    // 从购物车中移除
    function removeFromCart(courseId) {
        cartData.items = cartData.items.filter(item => item.id !== courseId);
        updateCart();
        
        // 查找课程数据
        const course = getCourseById(courseId);
        if (course) {
            showNotification(`"${course.title}" 已从购物车移除`);
        }
    }

    // 更新商品数量
    function updateQuantity(courseId, change) {
        const item = cartData.items.find(item => item.id === courseId);
        if (!item) return;
        
        item.quantity += change;
        
        // 如果数量变为0，移除该商品
        if (item.quantity <= 0) {
            removeFromCart(courseId);
            return;
        }
        
        updateCart();
    }

    // 更新购物车显示
    function updateCart() {
        console.log('updateCart called, items:', cartData.items); // 添加调试信息
        
        // 确保cartData.items是数组
        if (!Array.isArray(cartData.items)) {
            console.error('cartData.items is not an array in updateCart, resetting...');
            cartData.items = [];
        }
        
        // 更新购物车图标数量
        const cartBadge = document.querySelector('.cart-badge');
        if (!cartBadge) {
            console.error('Cart badge element not found!');
            return;
        }
        
        const totalQuantity = cartData.items.reduce((sum, item) => sum + item.quantity, 0);
        console.log('计算购物车总数量:', totalQuantity); // 添加调试信息
        
        // 直接设置徽章内容
        cartBadge.textContent = totalQuantity.toString();
        
        console.log('徽章数量已更新为:', cartBadge.textContent); // 添加调试信息
        
        // 更新购物车内容
        const cartItemsContainer = document.querySelector('.cart-items-container');
        if (!cartItemsContainer) {
            console.error('Cart items container not found!');
            return;
        }
        
        const cartEmpty = cartItemsContainer.querySelector('.cart-empty') || 
                         document.createElement('div');
        
        if (!cartEmpty.classList.contains('cart-empty')) {
            cartEmpty.className = 'cart-empty';
            cartEmpty.innerHTML = `
                <i class="fas fa-shopping-basket"></i>
                <p>购物车空空如也，快去添加课程吧！</p>
            `;
        }
        
        // 显示或隐藏空购物车提示
        if (totalQuantity === 0) {
            cartEmpty.style.display = 'block';
            cartItemsContainer.innerHTML = '';
            cartItemsContainer.appendChild(cartEmpty);
        } else {
            cartEmpty.style.display = 'none';
            
            // 清空现有项目
            cartItemsContainer.innerHTML = '';
            
            // 添加购物车项目
            cartData.items.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                
                // 构建图像URL，如果不存在则使用默认图像或图标
                const imageUrl = item.image || `../assets/images/courses/default.jpg`;
                const iconFallback = item.icon ? `<i class="${item.icon}" style="font-size: 24px;"></i>` : '<i class="fas fa-book" style="font-size: 24px;"></i>';
                
                cartItem.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${imageUrl}" alt="${item.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                        <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;background:rgba(0,0,0,0.2);">
                            ${iconFallback}
                        </div>
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">¥${item.price}</div>
                        <div class="cart-item-actions">
                            <div class="cart-quantity">
                                <button class="btn-quantity btn-decrease" data-course-id="${item.id}">-</button>
                                <span class="quantity-value">${item.quantity}</span>
                                <button class="btn-quantity btn-increase" data-course-id="${item.id}">+</button>
                            </div>
                        </div>
                    </div>
                    <button class="btn-remove" data-course-id="${item.id}">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                `;
                
                cartItemsContainer.appendChild(cartItem);
            });
            
            // 添加事件监听器
            document.querySelectorAll('.btn-decrease').forEach(btn => {
                btn.addEventListener('click', function() {
                    updateQuantity(this.dataset.courseId, -1);
                });
            });
            
            document.querySelectorAll('.btn-increase').forEach(btn => {
                btn.addEventListener('click', function() {
                    updateQuantity(this.dataset.courseId, 1);
                });
            });
            
            document.querySelectorAll('.btn-remove').forEach(btn => {
                btn.addEventListener('click', function() {
                    removeFromCart(this.dataset.courseId);
                });
            });
        }
        
        // 更新总价
        updateCartTotal();
        
        // 保存到 localStorage
        localStorage.setItem('cart-data', JSON.stringify(cartData));
        
        // 再次确保徽章显示正确
        cartBadge.textContent = totalQuantity.toString();
        console.log('最终徽章数量:', cartBadge.textContent); // 添加调试信息
    }

    // 更新购物车总价
    function updateCartTotal() {
        const totalValue = document.querySelector('.total-value');
        
        // 计算总价
        cartData.total = cartData.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        
        // 更新显示
        totalValue.textContent = `¥${cartData.total}`;
    }

    // 显示通知
    function showNotification(message) {
        const notification = document.querySelector('.cart-notification');
        
        // 清除之前的定时器
        if (notification._hideTimeout) {
            clearTimeout(notification._hideTimeout);
            notification._hideTimeout = null;
        }
        
        // 如果已经在显示，先移除类然后重新添加，触发动画效果重置
        if (notification.classList.contains('show')) {
            notification.classList.remove('show');
            
            // 使用延时确保动画重新触发
            setTimeout(() => {
                notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
                notification.classList.add('show');
                
                // 设置自动关闭
                notification._hideTimeout = setTimeout(() => {
                    notification.classList.remove('show');
                }, 3000);
            }, 10);
        } else {
            notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
            notification.classList.add('show');
            
            // 设置自动关闭
            notification._hideTimeout = setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }
    }

    // 初始化购物车
    function initCart() {
        console.log('Initializing cart...'); // 添加调试信息
        
        // 创建购物车元素
        const elements = createCartElements();
        
        console.log('Cart elements created:', elements); // 添加调试信息
        
        // 清空购物车
        cartData.items = [];
        localStorage.removeItem('cart-data');
        
        // 增强课程卡片
        enhanceCourseCards();
        
        // 初始化交互
        initCartInteractions(elements);
        
        // 初始化拖拽功能
        initDragAndDrop(elements);
        
        // 加载购物车数据
        loadCartData();
        
        // 绑定购物车按钮点击事件
        bindAddToCartButtons();
        
        // 恢复购物车位置
        restoreCartPosition(elements.cartIcon);
        
        // 初始更新购物车显示
        updateCart();
        
        // 确保购物车徽章正确显示
        const cartBadge = document.querySelector('.cart-badge');
        if (cartBadge) {
            const totalQuantity = cartData.items.reduce((sum, item) => sum + item.quantity, 0);
            cartBadge.textContent = totalQuantity;
            console.log('Initial badge value:', totalQuantity);
        }
        
        console.log('Cart initialized with data:', cartData); // 添加调试信息
        
        // 创建测试按钮
        createTestButtons();
    }

    // 创建测试按钮
    // function createTestButtons() {
    //     console.log('Creating test buttons...'); // 添加调试信息
        
    //     // 移除现有测试按钮
    //     const existingTestBtn = document.querySelector('#test-add-to-cart');
    //     if (existingTestBtn) existingTestBtn.remove();
        
    //     // 测试添加商品按钮
    //     const testButton = document.createElement('button');
    //     testButton.id = 'test-add-to-cart';
    //     testButton.textContent = '测试添加商品';
    //     testButton.style.position = 'fixed';
    //     testButton.style.bottom = '100px';
    //     testButton.style.right = '20px';
    //     testButton.style.zIndex = '9999';
    //     testButton.style.padding = '10px';
    //     testButton.style.backgroundColor = '#00f2fe';
    //     testButton.style.color = '#fff';
    //     testButton.style.border = 'none';
    //     testButton.style.borderRadius = '5px';
    //     testButton.style.cursor = 'pointer';
        
    //     testButton.addEventListener('click', function() {
    //         console.log('Test button clicked'); // 添加调试信息
    //         const courseCards = document.querySelectorAll('.course-card');
    //         if (courseCards.length > 0) {
    //             const testCard = courseCards[0];
    //             const testId = testCard.dataset.courseId;
    //             console.log('Test card ID:', testId); // 添加调试信息
    //             addToCart(testId, testCard);
    //         } else {
    //             console.error('No course cards found for test');
                
    //             // 如果没有课程卡片，创建一个测试项目
    //             const testId = 'test-course';
    //             const testCourse = {
    //                 id: testId,
    //                 title: '测试课程',
    //                 price: 299,
    //                 image: '../assets/images/courses/default.jpg',
    //                 level: '初级',
    //                 icon: 'fas fa-book'
    //             };
                
    //             // 手动添加到购物车
    //             cartData.items.push({
    //                 id: testId,
    //                 title: testCourse.title,
    //                 price: testCourse.price,
    //                 image: testCourse.image,
    //                 quantity: 1,
    //                 icon: testCourse.icon
    //             });
                
    //             showNotification(`"${testCourse.title}" 已添加到购物车`);
    //             updateCart();
    //         }
    //     });
        
    //     document.body.appendChild(testButton);
    //     console.log('Test button created'); // 添加调试信息
    // }

    // 加载购物车数据
    function loadCartData() {
        const savedCart = localStorage.getItem('cart-data');
        if (savedCart) {
            try {
                const parsedCart = JSON.parse(savedCart);
                
                // 合并数据，保留新增属性
                cartData = {
                    ...cartData,
                    ...parsedCart
                };
                
                // 确保数据有效，特别是items属性
                if (!Array.isArray(cartData.items)) {
                    cartData.items = [];
                }
                
                // 更新显示
                updateCart();
            } catch (e) {
                console.error('Error loading cart data:', e);
                localStorage.removeItem('cart-data');
            }
        }
    }

    // 绑定"拖动加入购物车"按钮事件
    function bindAddToCartButtons() {
        console.log('Binding add to cart buttons...'); // 添加调试信息
        
        const buttons = document.querySelectorAll('.btn-add-to-cart');
        console.log('Found add to cart buttons:', buttons.length); // 添加调试信息
        
        buttons.forEach(btn => {
            // 移除旧的事件监听器（避免重复绑定）
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            // 添加新的事件监听器
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const courseId = this.dataset.courseId;
                if (!courseId) {
                    console.error('No course ID found on button');
                    return;
                }
                
                console.log('Adding to cart:', courseId); // 添加调试信息
                
                const courseCard = this.closest('.course-card');
                if (!courseCard) {
                    console.error('Course card not found for button');
                    return;
                }
                
                addToCart(courseId, courseCard);
            });
        });
    }

    // 恢复购物车位置
    function restoreCartPosition(cartIcon) {
        const savedPosition = localStorage.getItem('cart-position');
        if (savedPosition) {
            try {
                const position = JSON.parse(savedPosition);
                
                // 应用保存的位置
                if (position.left) cartIcon.style.left = position.left + 'px';
                if (position.top) cartIcon.style.top = position.top + 'px';
                if (position.bottom) cartIcon.style.bottom = position.bottom + 'px';
                if (position.right) cartIcon.style.right = position.right + 'px';
                
                // 如果设置了top，则清除bottom
                if (position.top) cartIcon.style.bottom = 'auto';
                // 如果设置了left，则清除right
                if (position.left) cartIcon.style.right = 'auto';
            } catch (e) {
                console.error('Error restoring cart position:', e);
                localStorage.removeItem('cart-position');
            }
        }
    }

    // 添加调试信息
    function debugCart() {
        console.log('Cart initialized with data:', cartData);
        console.log('Available courses:', courses);
        
        const courseCards = document.querySelectorAll('.course-card');
        console.log('Found course cards:', courseCards.length);
        
        courseCards.forEach(card => {
            console.log('Card ID:', card.dataset.courseId);
        });
    }

    // 初始化
    initCart();
    
    // 添加窗口加载完成后重新绑定事件（解决某些情况下动态加载内容的问题）
    window.addEventListener('load', function() {
        console.log('Window loaded, rebinding cart buttons...'); // 添加调试信息
        
        // 重新绑定按钮事件
        bindAddToCartButtons();
        
        // 确保购物车数据正确
        if (!Array.isArray(cartData.items)) {
            console.error('cartData.items is not an array after window load, resetting...');
            cartData.items = [];
        }
        
        // 更新购物车显示
        updateCart();
        
        // 确保购物车徽章正确显示
        const cartBadge = document.querySelector('.cart-badge');
        if (cartBadge) {
            const totalQuantity = cartData.items.reduce((sum, item) => sum + item.quantity, 0);
            cartBadge.textContent = totalQuantity.toString();
            console.log('Badge value after window load:', totalQuantity);
        }
        
        // 调试信息
        console.log('Cart data after window load:', cartData);
        
        // 添加拖拽测试
        console.log('Testing drag and drop...');
        const courseCards = document.querySelectorAll('.course-card');
        console.log('Found course cards for drag test:', courseCards.length);
        
        courseCards.forEach(card => {
            console.log('Card ID for drag test:', card.dataset.courseId);
        });
        
        // 添加自动测试
        setTimeout(function() {
            console.log('执行自动测试...');
            
            // 添加测试项目
            const testId = 'auto-test-course';
            cartData.items.push({
                id: testId,
                title: '自动测试课程',
                price: 199,
                image: '../assets/images/courses/default.jpg',
                quantity: 1,
                icon: 'fas fa-robot'
            });
            
            // 更新显示
            updateCart();
            
            console.log('自动测试完成，当前购物车:', cartData.items);
            console.log('购物车徽章:', document.querySelector('.cart-badge').textContent);
            
            // 显示通知
            showNotification('自动测试添加商品完成');
        }, 3000);
    });
}); 