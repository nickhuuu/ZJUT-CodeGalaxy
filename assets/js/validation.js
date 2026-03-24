// 表单验证功能
document.addEventListener('DOMContentLoaded', () => {
    // 登录表单验证
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!loginForm.checkValidity()) {
                e.stopPropagation();
                loginForm.classList.add('was-validated');
                return;
            }

            // 获取表单数据
            const formData = new FormData(loginForm);
            const username = formData.get('username');
            const password = formData.get('password');
            const rememberMe = formData.get('rememberMe');

            // 保存登录信息
            if (rememberMe) {
                localStorage.setItem('username', username);
                localStorage.setItem('password', password);
                localStorage.setItem('rememberMe', 'true');
            } else {
                localStorage.removeItem('username');
                localStorage.removeItem('password');
                localStorage.removeItem('rememberMe');
            }

            // TODO: 实现登录逻辑
            console.log('登录信息：', { username, password, rememberMe });
            window.location.href = '../index.html';
        });

        // 加载保存的登录信息
        const savedUsername = localStorage.getItem('username');
        const savedPassword = localStorage.getItem('password');
        const savedRememberMe = localStorage.getItem('rememberMe');

        if (savedRememberMe === 'true') {
            loginForm.querySelector('#username').value = savedUsername || '';
            loginForm.querySelector('#password').value = savedPassword || '';
            loginForm.querySelector('#rememberMe').checked = true;
        }
    }

    // 联系表单验证
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                e.stopPropagation();
                contactForm.classList.add('was-validated');
                return;
            }

            // 获取表单数据
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');

            // 验证邮箱格式
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                const emailInput = contactForm.querySelector('#email');
                emailInput.setCustomValidity('请输入有效的邮箱地址');
                contactForm.classList.add('was-validated');
                return;
            }

            // TODO: 实现发送消息逻辑
            console.log('联系表单数据：', { name, email, subject, message });

            // 显示成功消息
            const alert = document.createElement('div');
            alert.className = 'alert alert-success alert-dismissible fade show mt-3';
            alert.innerHTML = `
                <strong>成功！</strong> 您的消息已发送，我们会尽快回复。
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;
            contactForm.insertAdjacentElement('beforebegin', alert);

            // 重置表单
            contactForm.reset();
            contactForm.classList.remove('was-validated');
        });

        // 实时验证
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.id === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value)) {
                        input.setCustomValidity('请输入有效的邮箱地址');
                    } else {
                        input.setCustomValidity('');
                    }
                }
                input.classList.add('was-validated');
            });
        });
    }
});

// 自定义表单验证样式
document.addEventListener('DOMContentLoaded', () => {
    // 添加自定义验证样式
    const forms = document.querySelectorAll('.needs-validation');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            // 添加验证图标
            const parent = input.parentElement;
            const icon = document.createElement('i');
            icon.className = 'fas fa-check-circle text-success position-absolute end-0 top-50 translate-middle-y me-3 d-none';
            parent.appendChild(icon);

            // 监听输入变化
            input.addEventListener('input', () => {
                if (input.checkValidity()) {
                    icon.classList.remove('d-none');
                    // 清除错误提示
                    const feedback = input.nextElementSibling;
                    if (feedback && feedback.classList.contains('invalid-feedback')) {
                        feedback.style.display = 'none';
                    }
                } else {
                    icon.classList.add('d-none');
                    // 显示错误提示
                    const feedback = input.nextElementSibling;
                    if (feedback && feedback.classList.contains('invalid-feedback')) {
                        feedback.style.display = 'block';
                    }
                }
            });
        });
    });
});

// 密码强度检查
function checkPasswordStrength(password) {
    let strength = 0;
    const feedback = {
        score: 0,
        suggestions: []
    };

    // 检查长度
    if (password.length < 8) {
        feedback.suggestions.push('密码长度应至少为8个字符');
    } else {
        strength += 1;
    }

    // 检查是否包含数字
    if (/\d/.test(password)) {
        strength += 1;
    } else {
        feedback.suggestions.push('添加数字可以提高密码强度');
    }

    // 检查是否包含小写字母
    if (/[a-z]/.test(password)) {
        strength += 1;
    } else {
        feedback.suggestions.push('添加小写字母可以提高密码强度');
    }

    // 检查是否包含大写字母
    if (/[A-Z]/.test(password)) {
        strength += 1;
    } else {
        feedback.suggestions.push('添加大写字母可以提高密码强度');
    }

    // 检查是否包含特殊字符
    if (/[!@#$%^&*]/.test(password)) {
        strength += 1;
    } else {
        feedback.suggestions.push('添加特殊字符可以提高密码强度');
    }

    feedback.score = strength;
    return feedback;
}