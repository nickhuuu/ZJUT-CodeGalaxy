// 轮播图功能
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.getElementById('mainCarousel');
    if (carousel) {
        // 初始化Bootstrap轮播图
        const bsCarousel = new bootstrap.Carousel(carousel, {
            interval: 5000, // 自动切换间隔时间
            keyboard: true, // 允许键盘控制
            pause: 'hover', // 鼠标悬停时暂停
            wrap: true // 循环播放
        });

        // 添加触摸滑动支持
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
        });

        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].clientX;
            handleSwipe();
        });

        function handleSwipe() {
            const swipeThreshold = 50; // 滑动阈值
            const swipeDistance = touchEndX - touchStartX;

            if (Math.abs(swipeDistance) > swipeThreshold) {
                if (swipeDistance > 0) {
                    bsCarousel.prev(); // 向右滑动，显示上一张
                } else {
                    bsCarousel.next(); // 向左滑动，显示下一张
                }
            }
        }

        // 添加键盘控制
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                bsCarousel.prev();
            } else if (e.key === 'ArrowRight') {
                bsCarousel.next();
            }
        });

        // 添加进度指示器
        const slides = carousel.querySelectorAll('.carousel-item');
        const totalSlides = slides.length;
        let currentSlide = 0;

        carousel.addEventListener('slide.bs.carousel', (e) => {
            currentSlide = e.to;
            updateProgress();
        });

        function updateProgress() {
            const progress = ((currentSlide + 1) / totalSlides) * 100;
            const progressBar = document.querySelector('.carousel-progress');
            if (progressBar) {
                progressBar.style.width = `${progress}%`;
            }
        }

        // 添加自动播放控制
        const playPauseBtn = document.createElement('button');
        playPauseBtn.className = 'carousel-control-play-pause btn btn-light btn-sm position-absolute bottom-0 start-50 translate-middle-x mb-3';
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        carousel.appendChild(playPauseBtn);

        let isPlaying = true;
        playPauseBtn.addEventListener('click', () => {
            if (isPlaying) {
                bsCarousel.pause();
                playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            } else {
                bsCarousel.cycle();
                playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            }
            isPlaying = !isPlaying;
        });

        // 图片预加载
        function preloadImages() {
            slides.forEach(slide => {
                const img = slide.querySelector('img');
                if (img) {
                    const src = img.getAttribute('src');
                    const preloadImg = new Image();
                    preloadImg.src = src;
                }
            });
        }

        preloadImages();
    }
});