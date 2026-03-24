// 初始化AOS动画库
document.addEventListener('DOMContentLoaded', function() {
    AOS.init();

    // 获取URL参数中的图书ID
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');

    // 从localStorage获取图书数据
    const books = JSON.parse(localStorage.getItem('books')) || [];
    const book = books.find(b => b.id === bookId);

    if (!book) {
        alert('未找到该教材信息');
        window.location.href = 'bookstore.html';
        return;
    }

    // 更新页面标题
    document.title = `${book.title} - 教材详情`;

    // 填充教材信息
    document.getElementById('bookCover').src = book.image;
    document.getElementById('bookCover').alt = book.title;
    document.getElementById('bookTitle').textContent = book.title;
    document.getElementById('bookAuthor').textContent = `作者：${book.author}`;
    document.getElementById('bookCategory').textContent = getCategoryName(book.category);
    document.getElementById('bookSales').textContent = `销量：${book.sales}`;
    document.getElementById('bookStock').textContent = `库存：${book.stock}`;

    // 计算折扣
    const discount = ((book.price / book.originalPrice) * 100).toFixed(0);
    document.getElementById('discountTag').textContent = `${discount}折`;
    document.getElementById('currentPrice').textContent = `¥${book.price.toFixed(2)}`;
    document.getElementById('originalPrice').textContent = `¥${book.originalPrice.toFixed(2)}`;

    // 填充教材详情
    document.getElementById('bookDescription').innerHTML = `
        <h4>教材简介</h4>
        <p>${book.description}</p>
        <h4 class="mt-4">适用对象</h4>
        <ul>
            <li>计算机相关专业的学生</li>
            <li>对编程感兴趣的初学者</li>
            <li>需要提升编程技能的在职人员</li>
        </ul>
        <h4 class="mt-4">特色优势</h4>
        <ul>
            <li>系统化的知识体系</li>
            <li>丰富的实战案例</li>
            <li>配套在线资源</li>
            <li>专业的教学服务</li>
        </ul>
    `;

    // 填充目录信息
    const chapters = getBookChapters(book.id);
    const chapterList = document.getElementById('chapterList');
    chapters.forEach((chapter, index) => {
        const li = document.createElement('li');
        li.className = 'chapter-item';
        li.innerHTML = `
            <h5>第${index + 1}章：${chapter.title}</h5>
            <p>${chapter.description}</p>
        `;
        chapterList.appendChild(li);
    });

    // 填充用户评价
    const reviews = getBookReviews(book.id);
    const reviewsContainer = document.getElementById('reviewsContainer');
    reviews.forEach(review => {
        const div = document.createElement('div');
        div.className = 'review-card';
        div.innerHTML = `
            <div class="review-header">
                <img src="${review.avatar}" alt="${review.name}" class="reviewer-avatar">
                <div class="reviewer-info">
                    <div class="reviewer-name">${review.name}</div>
                    <div class="review-date">${review.date}</div>
                </div>
                <div class="rating">
                    ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                </div>
            </div>
            <div class="review-content">${review.content}</div>
        `;
        reviewsContainer.appendChild(div);
    });

    // 加载相关推荐
    const relatedBooks = getRelatedBooks(book.id, book.category);
    const relatedContainer = document.getElementById('relatedBooks');
    relatedBooks.forEach(relatedBook => {
        const col = document.createElement('div');
        col.className = 'col-md-3';
        col.innerHTML = `
            <div class="related-book-card" onclick="window.location.href='detail.html?id=${relatedBook.id}'">
                <img src="${relatedBook.image}" alt="${relatedBook.title}" class="img-fluid mb-2">
                <h5>${relatedBook.title}</h5>
                <p class="mb-1">${relatedBook.author}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="text-primary">¥${relatedBook.price.toFixed(2)}</span>
                    <small class="text-muted">销量：${relatedBook.sales}</small>
                </div>
            </div>
        `;
        relatedContainer.appendChild(col);
    });
});

// 获取分类名称
function getCategoryName(category) {
    const categories = {
        'programming': '编程语言',
        'algorithm': '算法与数据结构',
        'system': '系统设计',
        'tools': '开发工具'
    };
    return categories[category] || category;
}

// 获取图书章节信息
function getBookChapters(bookId) {
    // 这里可以从后端API获取数据，现在使用模拟数据
    return [
        {
            title: '基础知识',
            description: '本章介绍基本概念和开发环境搭建'
        },
        {
            title: '核心语法',
            description: '详细讲解核心语法和编程规范'
        },
        {
            title: '高级特性',
            description: '深入探讨高级特性和最佳实践'
        },
        {
            title: '实战项目',
            description: '通过实战项目巩固所学知识'
        }
    ];
}

// 获取图书评价
function getBookReviews(bookId) {
    // 这里可以从后端API获取数据，现在使用模拟数据
    return [
        {
            name: '张三',
            avatar: '../assets/images/avatar1.jpg',
            rating: 5,
            date: '2024-03-15',
            content: '这本教材写得非常好，内容深入浅出，很适合初学者。'
        },
        {
            name: '李四',
            avatar: '../assets/images/avatar2.jpg',
            rating: 4,
            date: '2024-03-10',
            content: '整体不错，就是有些章节的例子可以再多一些。'
        },
        {
            name: '王五',
            avatar: '../assets/images/avatar3.jpg',
            rating: 5,
            date: '2024-03-05',
            content: '配套的在线资源很丰富，学习体验很好。'
        }
    ];
}

// 获取相关推荐
function getRelatedBooks(currentBookId, category) {
    const books = JSON.parse(localStorage.getItem('books')) || [];
    return books
        .filter(book => book.id !== currentBookId && book.category === category)
        .slice(0, 4);
}

// 添加到购物车
function addToCart() {
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');
    
    // 触发父页面的添加到购物车方法
    window.parent.addToCart(bookId);
    
    // 显示成功提示
    showToast('已添加到购物车');
}

// 立即购买
function buyNow() {
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');
    
    // 添加到购物车
    addToCart(bookId);
    
    // 跳转到结算页面
    // window.location.href = 'checkout.html';
    showToast('功能开发中...');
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