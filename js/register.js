const username = document.querySelector("#fullname");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const accountLocals = JSON.parse(localStorage.getItem("account")) || [];
function check() {
  if (!username && !email && !password) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Vui lòng nhập đầy đủ thông tin",
    });
  } else {
    if (accountLocals.length != 0) {
      if (accountLocals.some((account) => account.username == username)) {
      }
      if (accountLocals.some((account) => account.password == password)) {
      }
    }
  }
}
