// 初始化Swiper轮播
document.addEventListener('DOMContentLoaded', function() {
    // 初始化AOS动画库
    AOS.init();

    // 初始化Swiper轮播
    const swiper = new Swiper('.swiper-container', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    // 添加Banner内容
    const banners = [
        {
            title: '开学季大促',
            description: '精选教材8折起',
            image: '../assets/images/banner1.jpg',
            link: '#special-offers'
        },
        {
            title: '新书上市',
            description: '畅销编程教材',
            image: '../assets/images/banner2.jpg',
            link: '#new-arrivals'
        },
        // 可以添加更多Banner
    ];

    const swiperWrapper = document.querySelector('.swiper-wrapper');
    banners.forEach(banner => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = `
            <div class="banner-content">
                <h2>${banner.title}</h2>
                <p>${banner.description}</p>
                <a href="${banner.link}" class="btn btn-primary">立即查看</a>
            </div>
            <img src="${banner.image}" alt="${banner.title}">
        `;
        swiperWrapper.appendChild(slide);
    });

    // 初始化倒计时
    function initCountdown() {
        const countdownElement = document.querySelector('.countdown-timer');
        const endTime = new Date();
        endTime.setHours(endTime.getHours() + 4); // 4小时后结束

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = endTime - now;

            if (distance < 0) {
                countdownElement.innerHTML = '活动已结束';
                return;
            }

            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            countdownElement.innerHTML = `
                <div class="countdown-item">
                    <span class="countdown-value">${hours}</span>
                    <span class="countdown-label">时</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-value">${minutes}</span>
                    <span class="countdown-label">分</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-value">${seconds}</span>
                    <span class="countdown-label">秒</span>
                </div>
            `;

            if (distance < 60000) { // 小于1分钟
                countdownElement.classList.add('urgent');
            }
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    initCountdown();

    // 初始化浮动广告
    function initFloatingAd() {
        const floatingAd = document.getElementById('floatingAd');
        const closeBtn = document.getElementById('closeAd');
        
        setTimeout(() => {
            floatingAd.classList.add('show');
        }, 3000);
        
        closeBtn.addEventListener('click', () => {
            floatingAd.classList.remove('show');
            
            setTimeout(() => {
                floatingAd.classList.add('show');
            }, 120000); // 2分钟后再次显示
        });
    }

    initFloatingAd();

    // 拖放功能实现
    function initDragAndDrop() {
        const bookCards = document.querySelectorAll('.book-card');
        const cart = document.getElementById('shoppingCart');
        
        bookCards.forEach(card => {
            card.setAttribute('draggable', true);
            
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', card.dataset.bookId);
                card.classList.add('dragging');
            });
            
            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
            });
        });
        
        cart.addEventListener('dragover', (e) => {
            e.preventDefault();
            cart.classList.add('drag-over');
        });
        
        cart.addEventListener('dragleave', () => {
            cart.classList.remove('drag-over');
        });
        
        cart.addEventListener('drop', (e) => {
            e.preventDefault();
            cart.classList.remove('drag-over');
            
            const bookId = e.dataTransfer.getData('text/plain');
            addToCart(bookId);
        });
    }

    // 添加示例教材数据
    const books = [
        {
            id: 'book1',
            title: 'Python程序设计（第2版）',
            author: '张三',
            price: 59.00,
            originalPrice: 79.00,
            image: '../assets/images/book1.jpg',
            description: '本书深入浅出地介绍Python编程基础知识',
            category: 'programming',
            stock: 100,
            sales: 500
        },
        {
            id: 'book2',
            title: 'Java核心技术',
            author: '李四',
            price: 89.00,
            originalPrice: 128.00,
            image: '../assets/images/book2.jpg',
            description: '全面讲解Java编程语言和核心类库',
            category: 'programming',
            stock: 80,
            sales: 300
        },
        {
            id: 'book3',
            title: '算法导论（原书第4版）',
            author: '科尔曼',
            price: 128.00,
            originalPrice: 168.00,
            image: '../assets/images/book3.jpg',
            description: '算法领域的经典著作',
            category: 'algorithm',
            stock: 50,
            sales: 200
        },
        {
            id: 'book4',
            title: 'C++程序设计语言',
            author: '王五',
            price: 69.00,
            originalPrice: 99.00,
            image: '../assets/images/book4.jpg',
            description: 'C++编程入门到精通',
            category: 'programming',
            stock: 120,
            sales: 400
        },
        {
            id: 'book5',
            title: '数据结构与算法分析',
            author: '赵六',
            price: 58.00,
            originalPrice: 88.00,
            image: '../assets/images/book5.jpg',
            description: '详解数据结构与算法设计',
            category: 'algorithm',
            stock: 90,
            sales: 250
        }
    ];

    // 购物车数据
    let cartData = {
        items: [],
        total: 0
    };

    // 搜索功能
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    function searchBooks(query) {
        query = query.toLowerCase().trim();
        const filteredBooks = books.filter(book => 
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query) ||
            book.description.toLowerCase().includes(query)
        );
        
        renderBooks('specialOffers', filteredBooks.filter(book => book.price < book.originalPrice));
        renderBooks('newArrivals', filteredBooks.slice(-4));
    }

    searchBtn.addEventListener('click', () => {
        searchBooks(searchInput.value);
    });

    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            searchBooks(searchInput.value);
        }
    });

    // 排序功能
    const sortButtons = document.querySelectorAll('.sort-options .btn');
    
    function sortBooks(sortType) {
        let sortedBooks = [...books];
        
        switch(sortType) {
            case 'price-asc':
                sortedBooks.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sortedBooks.sort((a, b) => b.price - a.price);
                break;
            case 'sales':
                sortedBooks.sort((a, b) => b.sales - a.sales);
                break;
            case 'new':
                // 假设books数组的顺序就是上架时间的顺序
                sortedBooks.reverse();
                break;
        }
        
        renderBooks('specialOffers', sortedBooks.filter(book => book.price < book.originalPrice));
        renderBooks('newArrivals', sortedBooks.slice(-4));
    }

    sortButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            sortButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            sortBooks(button.dataset.sort);
        });
    });

    // 添加更多示例教材数据
    books.push(
        {
            id: 'book6',
            title: 'Web前端开发实战',
            author: '陈明',
            price: 79.00,
            originalPrice: 99.00,
            image: '../assets/images/book6.jpg',
            description: '全面讲解HTML、CSS和JavaScript',
            category: 'programming',
            stock: 150,
            sales: 350
        },
        {
            id: 'book7',
            title: '深入理解计算机系统',
            author: '布莱恩特',
            price: 139.00,
            originalPrice: 159.00,
            image: '../assets/images/book7.jpg',
            description: '计算机系统底层原理详解',
            category: 'system',
            stock: 60,
            sales: 180
        },
        {
            id: 'book8',
            title: 'Python数据分析',
            author: '王强',
            price: 69.00,
            originalPrice: 89.00,
            image: '../assets/images/book8.jpg',
            description: 'Python数据分析实战指南',
            category: 'programming',
            stock: 200,
            sales: 450
        }
    );

    // 商品详情页跳转
    function goToDetail(bookId) {
        window.location.href = `detail.html?id=${bookId}`;
    }

    // 修改renderBooks函数，添加点击跳转
    function renderBooks(containerId, booksData) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';
        
        booksData.forEach(book => {
            const discount = ((book.price / book.originalPrice) * 100).toFixed(0);
            const card = document.createElement('div');
            card.className = 'col-md-4 col-lg-3';
            card.innerHTML = `
                <div class="book-card" data-book-id="${book.id}" draggable="true">
                    <div class="discount-badge">${discount}折</div>
                    <div class="book-cover-wrapper" onclick="goToDetail('${book.id}')">
                        <img src="${book.image}" alt="${book.title}" class="book-cover">
                        <div class="book-hover-info">
                            <p>${book.description}</p>
                            <span>点击查看详情</span>
                        </div>
                    </div>
                    <h3 class="book-title">${book.title}</h3>
                    <p class="book-author">${book.author}</p>
                    <div class="book-meta">
                        <span class="book-sales">销量 ${book.sales}</span>
                        <span class="book-stock">库存 ${book.stock}</span>
                    </div>
                    <div class="book-price" data-price="${book.price}">
                        <span class="current-price">¥${book.price.toFixed(2)}</span>
                        <span class="original-price">¥${book.originalPrice.toFixed(2)}</span>
                    </div>
                    <div class="book-actions">
                        <button class="btn btn-primary btn-add-to-cart" onclick="addToCart('${book.id}')">
                            <i class="fas fa-shopping-cart"></i> 拖动加入购物车
                        </button>
                        <button class="btn btn-outline-primary btn-buy-now" onclick="buyNow('${book.id}')">
                            立即购买
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // 添加到购物车
    function addToCart(bookId) {
        const book = books.find(b => b.id === bookId);
        if (!book) return;

        const existingItem = cartData.items.find(item => item.id === bookId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cartData.items.push({
                id: book.id,
                title: book.title,
                price: book.price,
                image: book.image,
                quantity: 1
            });
        }

        updateCart();
        showToast('已添加到购物车');
    }

    // 从购物车移除
    function removeFromCart(bookId) {
        cartData.items = cartData.items.filter(item => item.id !== bookId);
        updateCart();
        showToast('已从购物车移除');
    }

    // 更新购物车显示
    function updateCart() {
        const cartItems = document.querySelector('.cart-items');
        cartItems.innerHTML = '';
        
        cartData.items.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <div class="cart-item-quantity">
                        <button class="btn-quantity" onclick="updateQuantity('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="btn-quantity" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                    <p>¥${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <button class="btn-remove" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-times"></i>
                </button>
            `;
            cartItems.appendChild(cartItem);
        });

        updateCartTotal();
    }

    // 更新商品数量
    function updateQuantity(bookId, change) {
        const item = cartData.items.find(item => item.id === bookId);
        if (item) {
            item.quantity = Math.max(1, item.quantity + change);
            updateCart();
        }
    }

    // 更新购物车总价
    function updateCartTotal() {
        cartData.total = cartData.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        document.getElementById('cartTotal').textContent = cartData.total.toFixed(2);
    }

    // 显示提示信息
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast show';
        toast.innerHTML = `
            <div class="toast-body">
                ${message}
            </div>
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    }

    // 立即购买
    function buyNow(bookId) {
        addToCart(bookId);
        // 跳转到结算页面
        // window.location.href = 'checkout.html';
        showToast('功能开发中...');
    }

    // 分类筛选
    document.querySelectorAll('.category-nav .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = e.target.getAttribute('href').replace('#', '');
            
            document.querySelectorAll('.category-nav .nav-link').forEach(l => {
                l.classList.remove('active');
            });
            e.target.classList.add('active');

            if (category === 'all') {
                renderBooks('specialOffers', books.filter(book => book.price < book.originalPrice));
                renderBooks('newArrivals', books.slice(-4));
            } else {
                const filteredBooks = books.filter(book => book.category === category);
                renderBooks('specialOffers', filteredBooks.filter(book => book.price < book.originalPrice));
                renderBooks('newArrivals', filteredBooks.slice(-4));
            }
        });
    });

    // 初始化页面
    renderBooks('specialOffers', books.filter(book => book.price < book.originalPrice));
    renderBooks('newArrivals', books.slice(-4));

    // 初始化拖放功能
    initDragAndDrop();

    // 移动端购物车切换
    const cartToggle = document.getElementById('cartToggle');
    const cartContainer = document.getElementById('shoppingCart');
    const cartCount = document.querySelector('.cart-count');

    if (cartToggle) {
        cartToggle.addEventListener('click', () => {
            cartContainer.classList.toggle('show');
        });

        // 点击购物车外部区域关闭购物车
        document.addEventListener('click', (e) => {
            if (!cartContainer.contains(e.target) && !cartToggle.contains(e.target)) {
                cartContainer.classList.remove('show');
            }
        });
    }

    // 更新购物车数量显示
    function updateCartCount() {
        const count = cartData.items.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCount) {
            cartCount.textContent = count;
            cartCount.style.display = count > 0 ? 'block' : 'none';
        }

        // 显示或隐藏空购物车提示
        const emptyCart = document.querySelector('.cart-empty');
        if (emptyCart) {
            emptyCart.style.display = count > 0 ? 'none' : 'block';
        }
    }

    // 在更新购物车时同时更新数量显示
    const originalUpdateCart = updateCart;
    updateCart = function() {
        originalUpdateCart();
        updateCartCount();
    };

    // 初始化购物车数量显示
    updateCartCount();
}); 