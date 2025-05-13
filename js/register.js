const username = document.querySelector("#fullname");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm_password");
const accountLocals = JSON.parse(localStorage.getItem("account")) || [{username: "admin", email: "admin@example.com", password: "admin123", role: "admin"}];
localStorage.setItem("account", JSON.stringify(accountLocals));
const registerButton = document.querySelector(".register");

registerButton.addEventListener("click", function (event) {
  event.preventDefault();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  if (!username.value || !email.value || !password.value || password.value !== confirmPassword.value) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Vui lòng nhập đầy đủ thông tin và đảm bảo mật khẩu khớp nhau.",
    });
    return;
  }

  if (!emailRegex.test(email.value)) {
    Swal.fire({
      icon: "error",
      title: "Email không hợp lệ",
      text: "Email không đúng định dạng",
    });
    return;
  }

  if (!passwordRegex.test(password.value)) {
    Swal.fire({
      icon: "error",
      title: "Mật khẩu không hợp lệ",
      text: "Mật khẩu phải có ít nhất 8 ký tự, bao gồm cả chữ và số.",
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
    return;

  } else {
    if (accountLocals.length != 0) {
      if (
        accountLocals.some((account) => account.username == username.value) &&
        accountLocals.some((account) => account.email == email.value) &&
        accountLocals.some((account) => account.password == password.value)
      ) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Thông tin này đã được sử dụng",
        });
      } else {
        const newAccount = {
          username: username.value,
          email: email.value,
          password: password.value,
          role: "user",
        };
        accountLocals.push(newAccount);
        localStorage.setItem("account", JSON.stringify(accountLocals));
        setTimeout(() => {
            Swal.fire({
              icon: "success",
              title: "Đăng kí thành công",
            }).then(() => {
              window.location.replace("../pages/login.html");
            });
          }, 500);
      }
    } else {
      const newAccount = {
        username: username.value,
        email: email.value,
        password: password.value,
        role: "user",
      };
      accountLocals.push(newAccount);
      localStorage.setItem("account", JSON.stringify(accountLocals));
      setTimeout(() => {
        Swal.fire({
          icon: "success",
          title: "Đăng kí thành công",
        }).then(() => {
          window.location.replace("../pages/login.html");
        });
      }, 500);
    }
  }

  const newAccount = {
    username: username.value,
    email: email.value,
    password: password.value,
  };
  accountLocals.push(newAccount);
  localStorage.setItem("account", JSON.stringify(accountLocals));

  setTimeout(() => {
    Swal.fire({
      icon: "success",
      title: "Đăng kí thành công",
    }).then(() => {
      window.location.replace("../pages/login.html");
    });
  }, 500);
});
function checkIfUserLogin() {
  const login = JSON.parse(localStorage.getItem("currentUser")) || [];
  if (login.length != 0) {
    window.history.back();
  }
}
checkIfUserLogin();
