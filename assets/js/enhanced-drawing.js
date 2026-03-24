/**
 * 增强的绘图功能
 * 支持图片保存和上传功能
 */

document.addEventListener('DOMContentLoaded', function() {
    // 初始化增强绘图功能
    initEnhancedDrawing();
});

/**
 * 初始化增强绘图功能
 */
function initEnhancedDrawing() {
    // 检查绘图画布是否存在
    const drawingCanvas = document.getElementById('drawingCanvas');
    if (!drawingCanvas) return;
    
    // 获取绘图工具栏
    const toolbar = drawingCanvas.parentElement.querySelector('.drawing-toolbar');
    if (!toolbar) return;
    
    // 增强工具栏，添加更多绘图工具
    enhanceToolbar(toolbar);
    
    // 增强保存和上传按钮功能
    enhanceSaveUploadButtons();
}

/**
 * 增强绘图工具栏
 * @param {HTMLElement} toolbar - 绘图工具栏元素
 */
function enhanceToolbar(toolbar) {
    // 添加形状工具（矩形、圆形、直线）
    const toolsGroup = toolbar.querySelector('.btn-group');
    if (toolsGroup) {
        // 添加形状工具按钮
        const shapeTools = document.createElement('div');
        shapeTools.className = 'btn-group btn-group-sm me-2';
        shapeTools.innerHTML = `
            <button class="btn btn-outline-primary" data-tool="rect" title="矩形">
                <i class="far fa-square"></i>
            </button>
            <button class="btn btn-outline-primary" data-tool="circle" title="圆形">
                <i class="far fa-circle"></i>
            </button>
            <button class="btn btn-outline-primary" data-tool="line" title="直线">
                <i class="fas fa-slash"></i>
            </button>
            <button class="btn btn-outline-primary" data-tool="text" title="文本">
                <i class="fas fa-font"></i>
            </button>
        `;
        
        // 插入到现有工具组后面
        toolsGroup.parentNode.insertBefore(shapeTools, toolsGroup.nextSibling);
        
        // 为新工具添加事件监听
        shapeTools.querySelectorAll('[data-tool]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // 移除所有工具按钮的active类
                toolbar.querySelectorAll('[data-tool]').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // 设置当前工具
                if (window.drawingCanvas) {
                    window.currentTool = btn.dataset.tool;
                }
            });
        });
    }
    
    // 添加填充颜色选择器
    const colorPicker = toolbar.querySelector('input[type="color"]');
    if (colorPicker) {
        const fillColorPicker = document.createElement('input');
        fillColorPicker.type = 'color';
        fillColorPicker.className = 'form-control form-control-sm me-2';
        fillColorPicker.value = '#ffffff';
        fillColorPicker.style.width = '40px';
        fillColorPicker.style.padding = '0';
        fillColorPicker.title = '填充颜色';
        
        // 插入到线条颜色选择器后面
        colorPicker.parentNode.insertBefore(fillColorPicker, colorPicker.nextSibling);
        
        // 添加事件监听
        fillColorPicker.addEventListener('change', (e) => {
            window.currentFillColor = e.target.value;
        });
    }
}

/**
 * 增强保存和上传按钮功能
 */
function enhanceSaveUploadButtons() {
    // 获取保存绘图按钮
    const saveDrawingBtn = document.getElementById('saveDrawingBtn');
    if (saveDrawingBtn) {
        // 替换原有的点击事件
        saveDrawingBtn.removeEventListener('click', saveDrawingBtn.clickHandler);
        saveDrawingBtn.clickHandler = function() {
            const timestamp = document.getElementById('noteTimestamp').value;
            const canvas = document.getElementById('drawingCanvas');
            
            if (canvas) {
                // 创建下载链接
                const link = document.createElement('a');
                link.download = `笔记_${timestamp.replace(':', '-')}.png`;
                link.href = canvas.toDataURL('image/png');
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // 同时保存到笔记列表
                const imageData = canvas.toDataURL('image/png');
                saveNoteToUI(timestamp, imageData, 'drawing');
                
                // 保存到本地存储
                saveNoteToStorage({
                    timestamp: timestamp,
                    videoTime: videojs.getPlayer('courseVideo').currentTime(),
                    content: imageData,
                    type: 'drawing',
                    date: new Date().toISOString()
                });
                
                // 关闭笔记表单
                document.querySelector('.note-form').style.display = 'none';
                
                // 显示成功提示
                showToast('图片已成功保存');
            }
        };
        saveDrawingBtn.addEventListener('click', saveDrawingBtn.clickHandler);
    }
    
    // 获取上传图片按钮
    const uploadDrawingBtn = document.getElementById('uploadDrawingBtn');
    if (uploadDrawingBtn) {
        // 替换原有的点击事件
        uploadDrawingBtn.removeEventListener('click', uploadDrawingBtn.clickHandler);
        uploadDrawingBtn.clickHandler = function() {
            // 创建文件输入元素
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.style.display = 'none';
            document.body.appendChild(fileInput);
            
            // 触发文件选择
            fileInput.click();
            
            // 文件选择后的处理
            fileInput.addEventListener('change', function() {
                if (fileInput.files && fileInput.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const canvas = document.getElementById('drawingCanvas');
                        if (canvas) {
                            const ctx = canvas.getContext('2d');
                            const img = new Image();
                            img.onload = function() {
                                // 清空画布
                                ctx.fillStyle = '#ffffff';
                                ctx.fillRect(0, 0, canvas.width, canvas.height);
                                
                                // 计算图片的缩放比例，保持原始比例
                                const scale = Math.min(
                                    canvas.width / img.width,
                                    canvas.height / img.height
                                );
                                const x = (canvas.width - img.width * scale) / 2;
                                const y = (canvas.height - img.height * scale) / 2;
                                
                                // 绘制图片
                                ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
                                
                                // 显示成功提示
                                showToast('图片已成功上传到画布');
                            };
                            img.src = e.target.result;
                        }
                    };
                    reader.readAsDataURL(fileInput.files[0]);
                }
                document.body.removeChild(fileInput);
            });
        };
        uploadDrawingBtn.addEventListener('click', uploadDrawingBtn.clickHandler);
    }
}

/**
 * 显示提示消息
 * @param {string} message - 提示消息内容
 */
function showToast(message) {
    // 检查是否已存在toast容器
    let toastContainer = document.querySelector('.drawing-toast-container');
    if (!toastContainer) {
        // 创建toast容器
        toastContainer = document.createElement('div');
        toastContainer.className = 'drawing-toast-container position-fixed bottom-0 end-0 p-3';
        toastContainer.style.zIndex = '5000';
        document.body.appendChild(toastContainer);
    }
    
    // 创建toast元素
    const toastId = 'toast-' + Date.now();
    const toastEl = document.createElement('div');
    toastEl.className = 'toast show';
    toastEl.id = toastId;
    toastEl.setAttribute('role', 'alert');
    toastEl.setAttribute('aria-live', 'assertive');
    toastEl.setAttribute('aria-atomic', 'true');
    toastEl.innerHTML = `
        <div class="toast-header">
            <strong class="me-auto">提示</strong>
            <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
        <div class="toast-body">
            ${message}
        </div>
    `;
    
    // 添加到容器
    toastContainer.appendChild(toastEl);
    
    // 添加关闭按钮事件
    toastEl.querySelector('.btn-close').addEventListener('click', function() {
        toastEl.remove();
    });
    
    // 3秒后自动关闭
    setTimeout(() => {
        toastEl.remove();
    }, 3000);
}

// 扩展绘图功能，处理形状绘制
document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('drawingCanvas');
    if (!canvas) return;
    
    // 初始化变量
    let startX, startY;
    let isDrawingShape = false;
    let shapePreview = null;
    
    // 保存原始的绘图事件处理函数
    const originalMousedown = canvas.onmousedown;
    const originalMousemove = canvas.onmousemove;
    const originalMouseup = canvas.onmouseup;
    const originalMouseout = canvas.onmouseout;
    
    // 重写鼠标按下事件
    canvas.addEventListener('mousedown', function(e) {
        const tool = window.currentTool;
        
        // 如果是形状工具，开始绘制形状
        if (tool === 'rect' || tool === 'circle' || tool === 'line' || tool === 'text') {
            isDrawingShape = true;
            const rect = canvas.getBoundingClientRect();
            startX = e.clientX - rect.left;
            startY = e.clientY - rect.top;
            
            // 如果是文本工具，显示文本输入框
            if (tool === 'text') {
                const text = prompt('请输入文本：');
                if (text) {
                    const ctx = canvas.getContext('2d');
                    ctx.font = `${window.currentSize * 5}px Arial`;
                    ctx.fillStyle = window.currentColor;
                    ctx.fillText(text, startX, startY);
                }
                isDrawingShape = false;
            }
            
            e.preventDefault();
            return;
        }
        
        // 否则使用原始的绘图处理函数
        if (typeof originalMousedown === 'function') {
            originalMousedown.call(canvas, e);
        }
    });
    
    // 重写鼠标移动事件
    canvas.addEventListener('mousemove', function(e) {
        const tool = window.currentTool;
        
        // 如果正在绘制形状，更新预览
        if (isDrawingShape && (tool === 'rect' || tool === 'circle' || tool === 'line')) {
            const rect = canvas.getBoundingClientRect();
            const currentX = e.clientX - rect.left;
            const currentY = e.clientY - rect.top;
            
            // 清除之前的预览
            if (shapePreview) {
                const ctx = canvas.getContext('2d');
                ctx.putImageData(shapePreview, 0, 0);
            } else {
                // 保存当前画布状态
                shapePreview = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
            }
            
            // 绘制新的预览
            const ctx = canvas.getContext('2d');
            ctx.beginPath();
            
            if (tool === 'rect') {
                ctx.rect(startX, startY, currentX - startX, currentY - startY);
            } else if (tool === 'circle') {
                const radius = Math.sqrt(Math.pow(currentX - startX, 2) + Math.pow(currentY - startY, 2));
                ctx.arc(startX, startY, radius, 0, Math.PI * 2);
            } else if (tool === 'line') {
                ctx.moveTo(startX, startY);
                ctx.lineTo(currentX, currentY);
            }
            
            ctx.strokeStyle = window.currentColor || '#000000';
            ctx.lineWidth = window.currentSize || 2;
            ctx.stroke();
            
            if (tool === 'rect' || tool === 'circle') {
                ctx.fillStyle = window.currentFillColor || 'rgba(255, 255, 255, 0.1)';
                ctx.fill();
            }
            
            e.preventDefault();
            return;
        }
        
        // 否则使用原始的绘图处理函数
        if (typeof originalMousemove === 'function') {
            originalMousemove.call(canvas, e);
        }
    });
    
    // 重写鼠标松开事件
    canvas.addEventListener('mouseup', function(e) {
        const tool = window.currentTool;
        
        // 如果正在绘制形状，完成绘制
        if (isDrawingShape && (tool === 'rect' || tool === 'circle' || tool === 'line')) {
            isDrawingShape = false;
            shapePreview = null;
            e.preventDefault();
            return;
        }
        
        // 否则使用原始的绘图处理函数
        if (typeof originalMouseup === 'function') {
            originalMouseup.call(canvas, e);
        }
    });
    
    // 重写鼠标离开事件
    canvas.addEventListener('mouseout', function(e) {
        const tool = window.currentTool;
        
        // 如果正在绘制形状，取消绘制
        if (isDrawingShape && (tool === 'rect' || tool === 'circle' || tool === 'line')) {
            // 恢复到之前的状态
            if (shapePreview) {
                const ctx = canvas.getContext('2d');
                ctx.putImageData(shapePreview, 0, 0);
            }
            
            isDrawingShape = false;
            shapePreview = null;
            e.preventDefault();
            return;
        }
        
        // 否则使用原始的绘图处理函数
        if (typeof originalMouseout === 'function') {
            originalMouseout.call(canvas, e);
        }
    });
});