// 3D头像渲染功能
document.addEventListener('DOMContentLoaded', () => {
    // 查找所有avatar-3d元素
    const avatarContainers = document.querySelectorAll('.avatar-3d');
    
    // 如果没有找到avatar-3d元素，则退出
    if (avatarContainers.length === 0) return;
    
    // 遍历所有avatar-3d元素
    avatarContainers.forEach(container => {
        // 查找容器内的图片元素
        const imgElement = container.querySelector('img');
        
        // 如果没有找到图片元素，则退出
        if (!imgElement) return;
        
        // 获取图片路径
        const imgSrc = imgElement.src;
        
        // 设置图片样式，确保在圆形区域内正确显示
        imgElement.style.width = '100%';
        imgElement.style.height = '100%';
        imgElement.style.objectFit = 'cover';
        imgElement.style.borderRadius = '50%';
        
        // 添加3D效果
        applyAvatarEffect(container, imgElement);
    });
});

/**
 * 为头像添加3D效果
 * @param {HTMLElement} container - 头像容器元素
 * @param {HTMLImageElement} imgElement - 图片元素
 */
function applyAvatarEffect(container, imgElement) {
    // 创建一个包装器，用于3D变换效果
    const wrapper = document.createElement('div');
    wrapper.style.width = '100%';
    wrapper.style.height = '100%';
    wrapper.style.position = 'relative';
    wrapper.style.transformStyle = 'preserve-3d';
    wrapper.style.transition = 'transform 0.3s ease';
    
    // 将图片移动到包装器中
    container.insertBefore(wrapper, imgElement);
    wrapper.appendChild(imgElement);
    
    // 添加鼠标移动事件监听器，实现3D悬停效果
    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        // 根据鼠标位置计算旋转角度，限制最大旋转角度为10度
        const rotateX = Math.min(Math.max(-10, y / 5), 10);
        const rotateY = Math.min(Math.max(-10, -x / 5), 10);
        
        // 应用3D变换
        wrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        
        // 添加光影效果
        const brightness = 1 + (x + y) / 200;
        imgElement.style.filter = `brightness(${brightness})`;
    });
    
    // 鼠标离开时恢复原状
    container.addEventListener('mouseleave', () => {
        wrapper.style.transform = 'rotateX(0) rotateY(0)';
        imgElement.style.filter = 'brightness(1)';
    });
    
    // 添加点击效果
    container.addEventListener('mousedown', () => {
        wrapper.style.transform = 'scale(0.95)';
    });
    
    container.addEventListener('mouseup', () => {
        wrapper.style.transform = 'scale(1)';
    });
}