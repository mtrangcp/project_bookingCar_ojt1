// Khi người dùng bấm nút Đăng nhập
const userAccount = JSON.parse(localStorage.getItem("account")) || [
  {
    username: "admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  },
];

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (currentUser) {
  if (currentUser.role === "admin") {
    window.location.replace("../pages/admin.html");
  } else {
    window.location.replace("../pages/interface.html");
  }
}

localStorage.setItem("account", JSON.stringify(userAccount));
window.addEventListener("load", function () {
  const savedEmail = localStorage.getItem("rememberedEmail");
  const savedPassword = localStorage.getItem("rememberedPassword");
  if (savedEmail && savedPassword) {
    document.getElementById("email").value = savedEmail;
    document.getElementById("password").value = savedPassword;
    document.getElementById("rememberMe").checked = true;
  }
});

function handleCredentialResponse(response) {
    const token = response.credential;
    console.log("Token đăng nhập:", token);
    fetch('/verify-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert("Đăng nhập thành công!");
            window.location.href = "/dashboard"; 
        } else {
            alert("Đăng nhập thất bại!");
        }
    });
}

// Hiển thị nút đăng nhập Google
window.onload = function () {
    google.accounts.id.initialize({
        client_id: "YOUR_CLIENT_ID", // Thay thế bằng Client ID thực tế
        callback: handleCredentialResponse
    });
    google.accounts.id.renderButton(
        document.querySelector(".social"),
        { theme: "outline", size: "large" }
    );
};


document.querySelector(".login").addEventListener("click", function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const remember = document.getElementById("rememberMe").checked;

  if (!email || !password) {
    Swal.fire({
      icon: "warning",
      title: "Thiếu thông tin",
      text: "Vui lòng nhập đầy đủ email và mật khẩu.",
    });
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find((u) => u.email === email && u.password === password);

  // Lấy danh sách tài khoản từ localStorage
  const accounts = JSON.parse(localStorage.getItem("account")) || [];

  const foundUser = accounts.find(
    (account) => account.email === email && account.password === password
  );

  if (foundUser) {
    Swal.fire({
      icon: "success",
      title: "Đăng nhập thành công",
      text: "Bạn sẽ được chuyển hướng đến trang chủ.",
      confirmButtonText: "OK",
    }).then(() => {
      localStorage.setItem("currentUser", JSON.stringify(foundUser));

      if (remember) {
        localStorage.setItem("rememberedEmail", email);
        localStorage.setItem("rememberedPassword", password);
      } else {
        localStorage.removeItem("rememberedEmail");
        localStorage.removeItem("rememberedPassword");
      }
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      if(currentUser.role === "admin"){
        window.location.replace("../pages/admin.html");
      }else{
          window.location.replace("../pages/interface.html");
      }
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Đăng nhập thất bại!",
      text: "Sai email hoặc mật khẩu. Vui lòng kiểm tra lại.",
    });
  }
});



