const username = document.querySelector("#fullname");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm_password");
const accountLocals = JSON.parse(localStorage.getItem("account")) || [];
const registerButton = document.querySelector(".register");

registerButton.addEventListener("click", function (event) {
  event.preventDefault();

  if (!username.value || !email.value || !password.value || password.value !== confirmPassword.value) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Vui lòng nhập đầy đủ thông tin và đảm bảo mật khẩu khớp nhau.",
    });
    return;
  }

  if (
    accountLocals.some((account) => account.username === username.value) ||
    accountLocals.some((account) => account.email === email.value)
  ) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Tên đăng nhập hoặc email đã được sử dụng.",
    });
  } else {
    const newAccount = {
      username: username.value,
      email: email.value,
      password: password.value,
    };

    accountLocals.push(newAccount);
    localStorage.setItem("account", JSON.stringify(accountLocals));

    Swal.fire({
      icon: "success",
      title: "Đăng ký thành công!",
      text: "Bạn sẽ được chuyển hướng đến trang đăng nhập.",
      confirmButtonText: "OK",
    }).then(() => {
      window.location.href = "../pages/login.html";
    });
  }
});
