// Canvas绘制功能
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('drawingCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let isDrawing = false;
    let currentTool = 'brush';
    let currentColor = '#000000';
    let currentSize = 2;
    let lastX = 0;
    let lastY = 0;

    // 初始化画布大小
    function initCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // 设置绘图工具
    function setTool(tool) {
        currentTool = tool;
        updateCursor();
    }

    // 更新鼠标样式
    function updateCursor() {
        switch (currentTool) {
            case 'brush':
                canvas.style.cursor = 'crosshair';
                break;
            case 'eraser':
                canvas.style.cursor = 'cell';
                break;
            case 'text':
                canvas.style.cursor = 'text';
                break;
        }
    }

    // 开始绘制
    function startDrawing(e) {
        isDrawing = true;
        [lastX, lastY] = [e.offsetX, e.offsetY];

        if (currentTool === 'text') {
            const text = prompt('请输入文本：');
            if (text) {
                ctx.font = `${currentSize * 10}px Arial`;
                ctx.fillStyle = currentColor;
                ctx.fillText(text, lastX, lastY);
            }
            isDrawing = false;
        }
    }

    // 绘制
    function draw(e) {
        if (!isDrawing) return;

        const x = e.offsetX;
        const y = e.offsetY;

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);

        if (currentTool === 'brush') {
            ctx.lineTo(x, y);
            ctx.strokeStyle = currentColor;
            ctx.lineWidth = currentSize;
            ctx.lineCap = 'round';
            ctx.stroke();
        } else if (currentTool === 'eraser') {
            ctx.arc(x, y, currentSize * 5, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
        }

        [lastX, lastY] = [x, y];
    }

    // 停止绘制
    function stopDrawing() {
        isDrawing = false;
    }

    // 清空画布
    function clearCanvas() {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // 保存图片
    function saveDrawing() {
        const link = document.createElement('a');
        link.download = 'drawing.png';
        link.href = canvas.toDataURL();
        link.click();
    }

    // 初始化工具栏
    function initToolbar() {
        const toolbar = document.createElement('div');
        toolbar.className = 'drawing-toolbar bg-light p-2 border-bottom';
        toolbar.innerHTML = `
            <div class="btn-group me-2">
                <button class="btn btn-outline-primary active" data-tool="brush">
                    <i class="fas fa-paint-brush"></i>
                </button>
                <button class="btn btn-outline-primary" data-tool="eraser">
                    <i class="fas fa-eraser"></i>
                </button>
                <button class="btn btn-outline-primary" data-tool="text">
                    <i class="fas fa-font"></i>
                </button>
            </div>
            <input type="color" class="btn btn-outline-primary me-2" value="#000000">
            <select class="btn btn-outline-primary me-2">
                <option value="2">细</option>
                <option value="5">中</option>
                <option value="10">粗</option>
            </select>
            <button class="btn btn-outline-danger me-2" id="clearCanvas">
                <i class="fas fa-trash"></i>
            </button>
            <button class="btn btn-outline-success" id="saveDrawing">
                <i class="fas fa-download"></i>
            </button>
        `;

        canvas.parentElement.insertBefore(toolbar, canvas);

        // 工具按钮事件
        toolbar.querySelectorAll('[data-tool]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                toolbar.querySelectorAll('[data-tool]').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                setTool(btn.dataset.tool);
            });
        });

        // 颜色选择器事件
        const colorPicker = toolbar.querySelector('input[type="color"]');
        colorPicker.addEventListener('change', (e) => {
            currentColor = e.target.value;
        });

        // 线条粗细选择器事件
        const sizeSelector = toolbar.querySelector('select');
        sizeSelector.addEventListener('change', (e) => {
            currentSize = parseInt(e.target.value);
        });

        // 清空画布事件
        document.getElementById('clearCanvas').addEventListener('click', clearCanvas);

        // 保存图片事件
        document.getElementById('saveDrawing').addEventListener('click', saveDrawing);
    }

    // 初始化事件监听
    function initEvents() {
        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseout', stopDrawing);
        window.addEventListener('resize', initCanvas);
    }

    // 初始化
    initCanvas();
    initToolbar();
    initEvents();
    setTool('brush');
});