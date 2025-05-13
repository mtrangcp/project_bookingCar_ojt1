document.querySelector(".login").addEventListener("click", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const newPassword = document.getElementById("newPassword").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const message = document.getElementById("loginMessage");
    const accountList = JSON.parse(localStorage.getItem("account")) || [];
    const userIndex = accountList.findIndex(account => account.email.toLowerCase() === email);

    if (userIndex === -1) {
        message.textContent = "Email không tồn tại trong hệ thống!";
        return;
    }
    if (!newPassword || !confirmPassword) {
        message.textContent = "Vui lòng nhập đầy đủ mật khẩu!";
        return;
    }
    if (newPassword !== confirmPassword) {
        message.textContent = "Mật khẩu không khớp!";
        return;
    }
    accountList[userIndex].password = newPassword;
    localStorage.setItem("account", JSON.stringify(accountList));
    message.style.color = "green";
    message.textContent = "Đặt lại mật khẩu thành công!";
    window.location.href="../pages/login.html"
});