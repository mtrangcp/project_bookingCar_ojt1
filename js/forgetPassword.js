document.querySelector(".login").addEventListener("click", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const newPassword = document.getElementById("newPassword").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const accountList = JSON.parse(localStorage.getItem("account")) || [];
    const userIndex = accountList.findIndex(account => account.email.toLowerCase() === email);
    if (userIndex === -1) {
        Swal.fire({
            icon: "error", 
            title: "Email không tồn tại",
            text: "Email bạn nhập không có trong hệ thống.",
        });
        return; 
    }
    if (!newPassword || !confirmPassword) {
        Swal.fire({
            icon: "warning",
            title: "Thiếu thông tin",
            text: "Vui lòng nhập đầy đủ mật khẩu!",
        });
        return;
    }
    if (newPassword !== confirmPassword) {
        Swal.fire({
            icon: "error",
            title: "Mật khẩu không khớp",
            text: "Vui lòng kiểm tra lại mật khẩu.",
        });
        return;
    }
    accountList[userIndex].password = newPassword;
    localStorage.setItem("account", JSON.stringify(accountList));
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

document.addEventListener("DOMContentLoaded", function () {
    const emailInput = document.getElementById("email");
    const newPasswordInput = document.getElementById("newPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const rememberMeCheckbox = document.getElementById("rememberMe");

    // Load dữ liệu đã nhớ (nếu có)
    const savedData = JSON.parse(localStorage.getItem("rememberedResetData"));
    if (savedData) {
        emailInput.value = savedData.email || "";
        newPasswordInput.value = savedData.newPassword || "";
        confirmPasswordInput.value = savedData.confirmPassword || "";
        rememberMeCheckbox.checked = true;
    }

    // Khi người dùng bấm nút "Xác nhận"
    document.querySelector(".login").addEventListener("click", function () {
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
    });
});

