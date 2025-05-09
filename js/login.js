// Khi người dùng bấm nút Đăng nhập
window.addEventListener("load", function () {
    const savedEmail = localStorage.getItem("rememberedEmail");
    const savedPassword = localStorage.getItem("rememberedPassword");
    if (savedEmail && savedPassword) {
        document.getElementById("email").value = savedEmail;
        document.getElementById("password").value = savedPassword;
        document.getElementById("rememberMe").checked = true;
    }
});

document.querySelector(".login").addEventListener("click", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const remember = document.getElementById("rememberMe").checked;
    const message = document.getElementById("loginMessage");

    message.textContent = "";

    if (!email || !password) {
        Swal.fire({
            icon: "warning",
            title: "Thiếu thông tin!",
            text: "Vui lòng nhập đầy đủ email và mật khẩu.",
        });
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    // Lấy danh sách tài khoản từ localStorage
    const accounts = JSON.parse(localStorage.getItem("account")) || [];

    const foundUser = accounts.find(account => account.email === email && account.password === password);

    if (foundUser) {
        Swal.fire({
            icon: "success",
            title: "Đăng nhập thành công!",
            text: "Bạn sẽ được chuyển hướng đến trang chủ.",
            confirmButtonText: "OK",
        }).then(() => {
            localStorage.setItem("currentUser", JSON.stringify(foundUser));

            // Nếu chọn nhớ đăng nhập thì lưu lại
            if (remember) {
                localStorage.setItem("rememberedEmail", email);
                localStorage.setItem("rememberedPassword", password);
            } else {
                localStorage.removeItem("rememberedEmail");
                localStorage.removeItem("rememberedPassword");
            }

            // Chuyển hướng đến trang interface.html
            window.location.href = "../pages/interface.html";
        });
    } else {
        Swal.fire({
            icon: "error",
            title: "Đăng nhập thất bại!",
            text: "Sai email hoặc mật khẩu. Vui lòng kiểm tra lại.",
        });
    }
});
function checkIfUserLogin(){
    const login = JSON.parse(localStorage.getItem("currentUser")) || [];
    if(login.length == 0){
        window.history.back();
    }
}
    checkIfUserLogin();

