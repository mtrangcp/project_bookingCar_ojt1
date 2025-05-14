document.addEventListener("DOMContentLoaded", function () {
    const emailInput = document.getElementById("email");
    const newPasswordInput = document.getElementById("newPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const otpInput = document.getElementById("otp");
    const rememberMeCheckbox = document.getElementById("rememberMe");

    const sendOtpBtn = document.getElementById("sendOtpBtn");
    const confirmBtn = document.getElementById("confirmBtn");

    // Gửi OTP
    sendOtpBtn.addEventListener('click', () => {
        const email = emailInput.value.trim();
        if (!email) {
            Swal.fire('Lỗi', 'Vui lòng nhập email trước!', 'warning');
            return;
        }

        const otp = Math.floor(100000 + Math.random() * 900000);
        localStorage.setItem('resetEmail', email);
        localStorage.setItem('otp', otp.toString());

        Swal.fire('OTP đã được gửi');
    });

    // Xác nhận đổi mật khẩu
    confirmBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const email = emailInput.value.trim().toLowerCase();
        const newPassword = newPasswordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();
        const otp = otpInput.value.trim();
        const storedOtp = localStorage.getItem("otp");
        const storedEmail = localStorage.getItem("resetEmail");

        if (!email || !newPassword || !confirmPassword || !otp) {
            Swal.fire('Thiếu thông tin', 'Vui lòng điền đầy đủ các trường!', 'warning');
            return;
        }

        if (email !== storedEmail) {
            Swal.fire('Sai email', 'Email không khớp với email đã gửi OTP.', 'error');
            return;
        }

        if (otp !== storedOtp) {
            Swal.fire('Sai mã OTP', 'Vui lòng kiểm tra lại mã OTP.', 'error');
            return;
        }

        if (newPassword !== confirmPassword) {
            Swal.fire('Lỗi', 'Mật khẩu xác nhận không khớp.', 'error');
            return;
        }

        const accountList = JSON.parse(localStorage.getItem("account")) || [];
        const userIndex = accountList.findIndex(acc => acc.email.toLowerCase() === email);
        if (userIndex === -1) {
            Swal.fire('Lỗi', 'Email không tồn tại trong hệ thống.', 'error');
            return;
        }

        accountList[userIndex].password = newPassword;
        localStorage.setItem("account", JSON.stringify(accountList));

        // Ghi nhớ nếu có chọn
        if (rememberMeCheckbox.checked) {
            const dataToSave = {
                email: emailInput.value.trim(),
                newPassword: newPasswordInput.value,
                confirmPassword: confirmPasswordInput.value
            };
            localStorage.setItem("rememberedResetData", JSON.stringify(dataToSave));
        } else {
            localStorage.removeItem("rememberedResetData");
        }

        // Xoá OTP
        localStorage.removeItem("otp");
        localStorage.removeItem("resetEmail");

        Swal.fire({
            icon: "success",
            title: "Thành công",
            text: "Mật khẩu đã được cập nhật!",
            confirmButtonText: "Đăng nhập"
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = "../pages/login.html";
            }
        });
    });
});