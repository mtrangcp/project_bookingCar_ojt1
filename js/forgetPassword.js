document.addEventListener("DOMContentLoaded", function () {
  const emailInput = document.getElementById("email");
  const newPasswordInput = document.getElementById("newPassword");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  let otpInput = document.getElementById("otpSent");

  const sendOtpBtn = document.getElementById("sendOtpBtn");
  const confirmBtn = document.getElementById("confirmBtn");
  let btnConfirmOTP = this.documentElement.querySelector("#btnconfirmOtp");

  const sendOtp = document.getElementById("sendOtp");
  const confirmOTP = document.getElementById("confirmOTP");
  const confirmPass = document.getElementById("confirmPass");
  sendOtp.style.display = "block";
  confirmOTP.style.display = "none";
  confirmPass.style.display = "none";

  // Gửi OTP
  sendOtpBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();
    if (!email) {
      Swal.fire("Lỗi", "Vui lòng nhập email trước!", "warning");
      return;
    }
    const accountList = JSON.parse(localStorage.getItem("account")) || [];
    const userIndex = accountList.findIndex(
      (acc) => acc.email.toLowerCase() === email
    );
    if (userIndex === -1) {
      Swal.fire("Lỗi", "Email không tồn tại trong hệ thống.", "error");
      return;
    }

    const otp = Math.floor(100000 + Math.random() * 900000);
    localStorage.setItem("otp", otp);
    localStorage.setItem("email", email);

    emailjs
      .send("service_1jk9s1g", "template_pokkz2t", {
        email: email,
        otp: otp,
      })
      .then(() => {
        alert("Mã OTP đã được gửi tới email.");

        sendOtp.style.display = "none";
        confirmOTP.style.display = "block";
        confirmPass.style.display = "none";
      })
      .catch((err) => {
        console.error("Lỗi khi gửi email:", err);
        alert("Không gửi được email OTP.");
      });

    btnConfirmOTP.addEventListener("click", function () {
      console.log("otp: ", otp);
      console.log("otpInput.value.trim(): ", +otpInput.value.trim());

      if (otp === +otpInput.value.trim()) {
        sendOtp.style.display = "none";
        confirmOTP.style.display = "none";
        confirmPass.style.display = "block";

        Swal.fire("OK", "OTP đúng!", "success");
      } else {
        Swal.fire("Lỗi", "OTP không đúng!", "warning");
        return;
      }
    });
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

    if (!newPassword || !confirmPassword) {
      Swal.fire(
        "Thiếu thông tin",
        "Vui lòng điền đầy đủ các trường!",
        "warning"
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Swal.fire("Lỗi", "Mật khẩu xác nhận không khớp.", "error");
      return;
    }

    const accountList = JSON.parse(localStorage.getItem("account")) || [];
    const userIndex = accountList.findIndex(
      (acc) => acc.email.toLowerCase() === email
    );
    accountList[userIndex].password = newPassword;
    localStorage.setItem("account", JSON.stringify(accountList));

    // Xoá OTP
    localStorage.removeItem("otp");
    localStorage.removeItem("resetEmail");

    Swal.fire({
      icon: "success",
      title: "Thành công",
      text: "Mật khẩu đã được cập nhật!",
      confirmButtonText: "Đăng nhập",
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.href = "../pages/login.html";
      }
    });
  });
});
