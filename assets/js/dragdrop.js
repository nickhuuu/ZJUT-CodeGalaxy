// 拖放功能
document.addEventListener('DOMContentLoaded', () => {
    // 初始化可拖拽元素
    function initDraggable() {
        const draggables = document.querySelectorAll('.draggable');
        draggables.forEach(draggable => {
            draggable.setAttribute('draggable', 'true');
            draggable.addEventListener('dragstart', handleDragStart);
            draggable.addEventListener('dragend', handleDragEnd);
        });
    }

    // 初始化放置区域
    function initDropZones() {
        const dropZones = document.querySelectorAll('.drop-zone');
        dropZones.forEach(zone => {
            zone.addEventListener('dragenter', handleDragEnter);
            zone.addEventListener('dragover', handleDragOver);
            zone.addEventListener('dragleave', handleDragLeave);
            zone.addEventListener('drop', handleDrop);
        });
    }

    // 拖拽开始
    function handleDragStart(e) {
        e.target.classList.add('dragging');
        e.dataTransfer.setData('text/plain', e.target.id);
        e.dataTransfer.effectAllowed = 'move';

        // 添加拖拽预览图
        if (e.target.tagName === 'DIV') {
            const preview = e.target.cloneNode(true);
            preview.style.opacity = '0.5';
            preview.style.position = 'absolute';
            preview.style.left = '-9999px';
            document.body.appendChild(preview);
            e.dataTransfer.setDragImage(preview, 0, 0);
            setTimeout(() => document.body.removeChild(preview), 0);
        }
    }

    // 拖拽结束
    function handleDragEnd(e) {
        e.target.classList.remove('dragging');
    }

    // 进入放置区域
    function handleDragEnter(e) {
        e.preventDefault();
        e.target.classList.add('drag-over');
    }

    // 在放置区域上方
    function handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    }

    // 离开放置区域
    function handleDragLeave(e) {
        e.target.classList.remove('drag-over');
    }

    // 放置
    function handleDrop(e) {
        e.preventDefault();
        const dropZone = e.target.closest('.drop-zone');
        dropZone.classList.remove('drag-over');

        const draggedId = e.dataTransfer.getData('text/plain');
        const draggedElement = document.getElementById(draggedId);

        if (!draggedElement) return;

        // 处理课程收藏
        if (dropZone.id === 'favorites') {
            handleFavorite(draggedElement);
        }
        // 处理课程进度
        else if (dropZone.id === 'progress') {
            handleProgress(draggedElement, dropZone);
        }
    }

    // 处理课程收藏
    function handleFavorite(course) {
        // 克隆课程卡片并添加到收藏夹
        const favorite = course.cloneNode(true);
        favorite.id = `favorite-${course.id}`;
        favorite.classList.add('favorite-item');

        // 添加删除按钮
        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn btn-sm btn-danger position-absolute top-0 end-0 m-2';
        removeBtn.innerHTML = '<i class="fas fa-times"></i>';
        removeBtn.addEventListener('click', () => {
            favorite.remove();
            // 从本地存储中移除
            const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
            const index = favorites.indexOf(course.id);
            if (index > -1) {
                favorites.splice(index, 1);
                localStorage.setItem('favorites', JSON.stringify(favorites));
            }
        });
        favorite.appendChild(removeBtn);

        // 添加到收藏区域
        document.getElementById('favorites').appendChild(favorite);

        // 保存到本地存储
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        if (!favorites.includes(course.id)) {
            favorites.push(course.id);
            localStorage.setItem('favorites', JSON.stringify(favorites));
            showToast('课程已添加到收藏夹');
        }
    }

    // 处理课程进度
    function handleProgress(course, dropZone) {
        const progressItem = document.createElement('div');
        progressItem.className = 'progress-item d-flex align-items-center p-2 border rounded mb-2';
        progressItem.setAttribute('draggable', 'true');

        // 创建进度条
        const progress = document.createElement('div');
        progress.className = 'progress flex-grow-1 mx-2';
        progress.style.height = '20px';
        progress.innerHTML = `
            <div class="progress-bar" role="progressbar" style="width: 0%" 
                 aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">0%</div>
        `;

        // 创建控制按钮
        const controls = document.createElement('div');
        controls.className = 'btn-group btn-group-sm ms-2';
        controls.innerHTML = `
            <button class="btn btn-outline-primary" onclick="updateProgress(this, -10)">
                <i class="fas fa-minus"></i>
            </button>
            <button class="btn btn-outline-primary" onclick="updateProgress(this, 10)">
                <i class="fas fa-plus"></i>
            </button>
            <button class="btn btn-outline-danger" onclick="this.closest('.progress-item').remove()">
                <i class="fas fa-trash"></i>
            </button>
        `;

        progressItem.appendChild(document.createTextNode(course.querySelector('.card-title').textContent));
        progressItem.appendChild(progress);
        progressItem.appendChild(controls);
        dropZone.appendChild(progressItem);

        // 保存到本地存储
        saveProgress();
        showToast('课程已添加到进度列表');
    }

    // 更新进度
    window.updateProgress = function(btn, change) {
        const progressBar = btn.closest('.progress-item').querySelector('.progress-bar');
        let progress = parseInt(progressBar.style.width) || 0;
        progress = Math.max(0, Math.min(100, progress + change));
        progressBar.style.width = `${progress}%`;
        progressBar.textContent = `${progress}%`;
        progressBar.setAttribute('aria-valuenow', progress);

        // 保存到本地存储
        saveProgress();
    };

    // 保存进度到本地存储
    function saveProgress() {
        const progressItems = document.querySelectorAll('#progress .progress-item');
        const progress = Array.from(progressItems).map(item => ({
            title: item.childNodes[0].textContent,
            progress: parseInt(item.querySelector('.progress-bar').style.width) || 0
        }));
        localStorage.setItem('courseProgress', JSON.stringify(progress));
    }

    // 显示提示信息
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast position-fixed bottom-0 end-0 m-3';
        toast.setAttribute('role', 'alert');
        toast.innerHTML = `
            <div class="toast-body bg-success text-white rounded">
                ${message}
            </div>
        `;
        document.body.appendChild(toast);

        // 使用Bootstrap的Toast组件
        const bsToast = new bootstrap.Toast(toast, { delay: 2000 });
        bsToast.show();

        // 移除元素
        toast.addEventListener('hidden.bs.toast', () => toast.remove());
    }

    // 加载保存的数据
    function loadSavedData() {
        // 加载收藏
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        favorites.forEach(id => {
            const course = document.getElementById(id);
            if (course) handleFavorite(course);
        });

        // 加载进度
        const progress = JSON.parse(localStorage.getItem('courseProgress') || '[]');
        const progressZone = document.getElementById('progress');
        progress.forEach(item => {
            const progressItem = document.createElement('div');
            progressItem.className = 'progress-item d-flex align-items-center p-2 border rounded mb-2';
            progressItem.innerHTML = `
                ${item.title}
                <div class="progress flex-grow-1 mx-2" style="height: 20px;">
                    <div class="progress-bar" role="progressbar" style="width: ${item.progress}%" 
                         aria-valuenow="${item.progress}" aria-valuemin="0" aria-valuemax="100">
                        ${item.progress}%
                    </div>
                </div>
                <div class="btn-group btn-group-sm ms-2">
                    <button class="btn btn-outline-primary" onclick="updateProgress(this, -10)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <button class="btn btn-outline-primary" onclick="updateProgress(this, 10)">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="btn btn-outline-danger" onclick="this.closest('.progress-item').remove()">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            progressZone.appendChild(progressItem);
        });
    }

    // 初始化
    initDraggable();
    initDropZones();
    loadSavedData();
});