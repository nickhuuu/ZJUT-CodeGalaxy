// 注册表单验证功能
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;

    const inputs = registerForm.querySelectorAll('input');
    const password = registerForm.querySelector('#password');
    const confirmPassword = registerForm.querySelector('#confirmPassword');
    const agreeTerms = registerForm.querySelector('#agreeTerms');

    // 实时验证函数
    function validateInput(input) {
        const isValid = input.checkValidity();
        if (isValid) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            const feedback = input.nextElementSibling;
            if (feedback && feedback.classList.contains('invalid-feedback')) {
                feedback.style.display = 'none';
            }
        } else {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            const feedback = input.nextElementSibling;
            if (feedback && feedback.classList.contains('invalid-feedback')) {
                feedback.style.display = 'block';
            }
        }
    }

    // 密码强度验证
    function validatePassword() {
        const value = password.value;
        const hasUpperCase = /[A-Z]/.test(value);
        const hasLowerCase = /[a-z]/.test(value);
        const hasNumber = /\d/.test(value);
        const isLongEnough = value.length >= 8;

        const isValid = hasUpperCase && hasLowerCase && hasNumber && isLongEnough;
        password.setCustomValidity(isValid ? '' : '密码必须包含大小写字母和数字，且长度不少于8位');

        // 更新密码输入框的验证状态
        if (isValid) {
            password.classList.remove('is-invalid');
            password.classList.add('is-valid');
        } else {
            password.classList.remove('is-valid');
            password.classList.add('is-invalid');
        }

        // 同时验证确认密码
        if (confirmPassword.value) {
            validateConfirmPassword();
        }
    }

    // 确认密码验证
    function validateConfirmPassword() {
        const isValid = confirmPassword.value === password.value;
        confirmPassword.setCustomValidity(isValid ? '' : '两次输入的密码不一致');
        validateInput(confirmPassword);
    }

    // 服务条款勾选验证
    function validateTerms() {
        const isValid = agreeTerms.checked;
        agreeTerms.setCustomValidity(isValid ? '' : '您必须同意服务条款和隐私政策才能注册');
        if (isValid) {
            agreeTerms.classList.remove('is-invalid');
            const feedback = agreeTerms.nextElementSibling.nextElementSibling;
            if (feedback) {
                feedback.style.display = 'none';
            }
        } else {
            agreeTerms.classList.add('is-invalid');
            const feedback = agreeTerms.nextElementSibling.nextElementSibling;
            if (feedback) {
                feedback.style.display = 'block';
            }
        }
    }

    // 为所有输入框添加实时验证
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input === password) {
                validatePassword();
            } else if (input === confirmPassword) {
                validateConfirmPassword();
            } else {
                validateInput(input);
            }
        });
    });

    // 为服务条款复选框添加验证
    agreeTerms.addEventListener('change', validateTerms);

    // 表单提交验证
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // 验证所有输入
        inputs.forEach(input => {
            if (input !== password) {
                validateInput(input);
            }
        });
        validatePassword();
        validateConfirmPassword();
        validateTerms();

        // 手动向表单添加was-validated类以触发Bootstrap验证样式
        registerForm.classList.add('was-validated');

        if (!registerForm.checkValidity()) {
            e.stopPropagation();
            return;
        }

        // TODO: 实现注册逻辑
        console.log('注册表单验证通过');
    });
});