// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 加载收货地址
    loadAddresses();
    // 加载订单商品
    loadOrderItems();
    // 初始化支付方式选择
    initPaymentMethods();
    // 计算订单金额
    calculateOrder();
});

// 加载收货地址列表
function loadAddresses() {
    // 从localStorage获取地址数据
    const addresses = JSON.parse(localStorage.getItem('addresses')) || getDefaultAddresses();
    const addressList = document.getElementById('addressList');
    
    // 清空地址列表
    addressList.innerHTML = '';
    
    // 添加地址卡片
    addresses.forEach(address => {
        const div = document.createElement('div');
        div.className = 'address-card';
        if (address.isDefault) {
            div.classList.add('selected');
        }
        div.innerHTML = `
            <div class="address-name">
                ${address.name}
                ${address.isDefault ? '<span class="badge bg-primary ms-2">默认</span>' : ''}
            </div>
            <div class="address-details">${address.province}${address.city}${address.district}${address.detail}</div>
            <div class="address-phone">${address.phone}</div>
            <div class="address-actions">
                <button class="btn btn-sm btn-outline-danger" onclick="deleteAddress(${address.id})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
        
        // 添加点击事件
        div.addEventListener('click', (e) => {
            // 如果点击的是删除按钮，不触发选择事件
            if (!e.target.closest('.btn-outline-danger')) {
                selectAddress(div);
            }
        });
        addressList.appendChild(div);
    });
    
    // 添加新增地址按钮
    const addButton = document.createElement('div');
    addButton.className = 'address-card';
    addButton.innerHTML = `
        <button class="btn-add-address">
            <i class="fas fa-plus"></i>
            <div>新增收货地址</div>
        </button>
    `;
    addButton.addEventListener('click', showAddAddressModal);
    addressList.appendChild(addButton);
    
    // 如果没有选中的地址，默认选中第一个
    if (!document.querySelector('.address-card.selected') && addresses.length > 0) {
        selectAddress(addressList.firstElementChild);
    }
}

// 获取默认地址数据
function getDefaultAddresses() {
    return [
        {
            name: '张三',
            phone: '13800138000',
            province: '浙江省',
            city: '杭州市',
            district: '西湖区',
            detail: '浙江工业大学屏峰校区'
        }
    ];
}

// 选择收货地址
function selectAddress(addressCard) {
    // 移除其他地址的选中状态
    document.querySelectorAll('.address-card').forEach(card => {
        card.classList.remove('selected');
    });
    // 添加选中状态
    addressCard.classList.add('selected');
}

// 显示新增地址模态框
function showAddAddressModal() {
    // 清空表单
    document.getElementById('addressForm').reset();
    // 显示模态框
    const modal = new bootstrap.Modal(document.getElementById('addressModal'));
    modal.show();
}

// 保存地址
function saveAddress() {
    // 获取表单数据
    const name = document.getElementById('addressName').value.trim();
    const phone = document.getElementById('addressPhone').value.trim();
    const province = document.getElementById('addressProvince').value.trim();
    const city = document.getElementById('addressCity').value.trim();
    const district = document.getElementById('addressDistrict').value.trim();
    const detail = document.getElementById('addressDetail').value.trim();
    const setDefault = document.getElementById('setDefault').checked;

    // 验证手机号
    if (!/^1[3-9]\d{9}$/.test(phone)) {
        showToast('请输入正确的手机号码');
        return;
    }

    // 创建新地址对象
    const newAddress = {
        id: Date.now(), // 使用时间戳作为唯一ID
        name,
        phone,
        province,
        city,
        district,
        detail,
        isDefault: setDefault
    };

    // 获取现有地址列表
    let addresses = JSON.parse(localStorage.getItem('addresses')) || [];

    // 如果设置为默认地址，取消其他地址的默认状态
    if (setDefault) {
        addresses = addresses.map(addr => ({
            ...addr,
            isDefault: false
        }));
    }

    // 添加新地址
    if (setDefault) {
        addresses.unshift(newAddress);
    } else {
        addresses.push(newAddress);
    }

    // 保存到localStorage
    localStorage.setItem('addresses', JSON.stringify(addresses));

    // 关闭模态框
    const modal = bootstrap.Modal.getInstance(document.getElementById('addressModal'));
    modal.hide();

    // 重新加载地址列表
    loadAddresses();

    // 显示成功提示
    showToast('地址添加成功');
}

// 删除地址
function deleteAddress(addressId) {
    if (!confirm('确定要删除这个地址吗？')) {
        return;
    }

    // 获取地址列表
    let addresses = JSON.parse(localStorage.getItem('addresses')) || [];
    
    // 删除指定地址
    addresses = addresses.filter(addr => addr.id !== addressId);
    
    // 保存更新后的地址列表
    localStorage.setItem('addresses', JSON.stringify(addresses));
    
    // 重新加载地址列表
    loadAddresses();
    
    // 显示提示
    showToast('地址已删除');
}

// 加载订单商品
function loadOrderItems() {
    // 从localStorage获取购物车数据
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const books = JSON.parse(localStorage.getItem('books')) || [];
    const orderItems = document.getElementById('orderItems');
    
    // 清空订单商品列表
    orderItems.innerHTML = '';
    
    // 添加商品项
    cartItems.forEach(item => {
        const book = books.find(b => b.id === item.id);
        if (book) {
            const div = document.createElement('div');
            div.className = 'order-item';
            div.innerHTML = `
                <img src="${book.image}" alt="${book.title}" class="item-image">
                <div class="item-info">
                    <div class="item-title">${book.title}</div>
                    <div class="item-author">${book.author}</div>
                    <div class="item-price">¥${book.price.toFixed(2)}</div>
                </div>
                <div class="item-quantity">x${item.quantity}</div>
                <div class="item-total">¥${(book.price * item.quantity).toFixed(2)}</div>
            `;
            orderItems.appendChild(div);
        }
    });
}

// 初始化支付方式选择
function initPaymentMethods() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    paymentMethods.forEach(method => {
        method.addEventListener('click', () => {
            // 移除其他支付方式的选中状态
            paymentMethods.forEach(m => m.classList.remove('selected'));
            // 添加选中状态
            method.classList.add('selected');
        });
    });
}

// 计算订单金额
function calculateOrder() {
    // 从localStorage获取购物车数据
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const books = JSON.parse(localStorage.getItem('books')) || [];
    
    // 计算商品总价
    let subtotal = 0;
    cartItems.forEach(item => {
        const book = books.find(b => b.id === item.id);
        if (book) {
            subtotal += book.price * item.quantity;
        }
    });
    
    // 设置运费（示例：满100免运费）
    const shipping = subtotal >= 100 ? 0 : 10;
    
    // 计算优惠（示例：满200减20）
    const discount = subtotal >= 200 ? 20 : 0;
    
    // 计算总金额
    const total = subtotal + shipping - discount;
    
    // 更新显示
    document.getElementById('subtotal').textContent = `¥${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `¥${shipping.toFixed(2)}`;
    document.getElementById('discount').textContent = `-¥${discount.toFixed(2)}`;
    document.getElementById('total').textContent = `¥${total.toFixed(2)}`;
}

// 提交订单
function submitOrder() {
    // 验证收货地址
    const selectedAddress = document.querySelector('.address-card.selected');
    if (!selectedAddress || selectedAddress.querySelector('.btn-add-address')) {
        alert('请选择收货地址');
        return;
    }
    
    // 验证支付方式
    const selectedPayment = document.querySelector('.payment-method.selected');
    if (!selectedPayment) {
        alert('请选择支付方式');
        return;
    }
    
    // 获取订单信息
    const orderInfo = {
        address: {
            name: selectedAddress.querySelector('.address-name').textContent,
            details: selectedAddress.querySelector('.address-details').textContent,
            phone: selectedAddress.querySelector('.address-phone').textContent
        },
        payment: selectedPayment.dataset.payment,
        items: JSON.parse(localStorage.getItem('cartItems')) || [],
        total: parseFloat(document.getElementById('total').textContent.slice(1)),
        createTime: new Date().toISOString()
    };
    
    // 保存订单
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(orderInfo);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // 清空购物车
    localStorage.removeItem('cartItems');
    
    // 跳转到支付页面
    // window.location.href = `payment.html?orderId=${orders.length - 1}`;
    alert('订单提交成功！支付功能开发中...');
    window.location.href = 'bookstore.html';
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