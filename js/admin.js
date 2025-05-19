// check login
// let statusLogin = localStorage.getItem("proRememberMe");
// let sessionLogin = sessionStorage.getItem("currentLoginSS");

// if (!statusLogin && !sessionLogin) {
//   window.location.href = "../pages/login.html";
// }

// Dashboard: Cập nhật số liệu thống kê
const stats = {
  totalPassengers: 2547,
  activeRoutes: 186,
  successRate: 87.5,
  todayRevenue: 847245,
};

function updateDashboard() {
  document.querySelector(".card:nth-child(1) p").textContent =
    stats.totalPassengers;
  document.querySelector(".card:nth-child(2) p").textContent =
    stats.activeRoutes;
  document.querySelector(
    ".card:nth-child(3) p"
  ).textContent = `${stats.successRate}%`;
  document.querySelector(
    ".card:nth-child(4) p"
  ).textContent = `$${stats.todayRevenue.toLocaleString()}`;
}

document.addEventListener("DOMContentLoaded", updateDashboard);

// Gán sự kiện hủy vé (ví dụ trên trạng thái "Đã hủy")
document.querySelectorAll(".status.cancelled").forEach((status) => {
  const ticketID = status
    .closest("tr")
    .querySelector("td:nth-child(1)").textContent;
  status.addEventListener("click", () => confirmCancel(ticketID));
});

document.getElementById("logout-link").addEventListener("click", (event) => {
  event.preventDefault(); // Ngăn chặn hành vi mặc định của liên kết

  Swal.fire({
    title: "Bạn có chắc chắn muốn đăng xuất?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Đăng xuất",
    cancelButtonText: "Hủy",
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem("currentUser"); // Xóa thông tin đăng nhập nếu có

      Swal.fire({
        title: "Đã đăng xuất!",
        text: "Bạn sẽ được chuyển đến trang đăng nhập.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });

      setTimeout(() => {
        window.location.replace("../pages/login.html"); // Chuyển hướng đến trang đăng nhập
      }, 2000);
    }
  });
});
document.querySelector(".avatar").addEventListener("click", (event) => {
  event.stopPropagation(); // Ngăn chặn sự kiện lan ra ngoài
  const dropdown = document.querySelector(".dropdown");
  dropdown.classList.toggle("active"); // Thêm hoặc xóa class "active" khi bấm vào avatar
});

// Đóng dropdown khi click ra ngoài
document.addEventListener("click", (event) => {
  const dropdown = document.querySelector(".dropdown");
  if (
    !dropdown.contains(event.target) &&
    !event.target.classList.contains("avatar")
  ) {
    dropdown.classList.remove("active"); // Đóng dropdown nếu bấm ra ngoài
  }
});
const accountLocals = JSON.parse(localStorage.getItem("ticket")) || [];
const table = document.querySelector(".table tbody");
function render() {
  table.textContent = "";
  for (
    let i = 0;
    i < (accountLocals.length < 3 ? accountLocals.length : 3);
    i++
  ) {
    const row = document.createElement("tr");
    row.innerHTML = `
    <td>#KH00${i + 1}</td>
    <td>${accountLocals[i].username}</td>
    <td>${accountLocals[i].start} - ${accountLocals[i].end}</td>
    <td><span class="status pending">Chưa thanh toán</span></td>
    <td><a href="#" id="detail">Xem</a></td>
    `;
    row.querySelector("#detail").addEventListener("click", function () {
      Swal.fire({
        title: "Chi tiết hành khách",
        html: `<strong>Tên:</strong> ${accountLocals[i].username}<br>
        <strong>Tuyến:</strong> ${accountLocals[i].start} - ${
          accountLocals[i].end
        }<br>
        <strong>Trạng thái:</strong> ${
          row.querySelector(".status").textContent
        }`,
        icon: "info",
        confirmButtonText: "Đóng",
      });
    });

    table.appendChild(row);
  }
}
render();

const bookingRecently =
  JSON.parse(localStorage.getItem("bookingRecently")) || [];

const historyActivity =
  JSON.parse(localStorage.getItem("historyActivity")) || [];

const bookingHistory = document.querySelector(".bookingRecently");

const action = document.querySelector(".historyActivity");

for (
  let index = 0;
  index < (bookingRecently.length < 3 ? bookingRecently.length : 3);
  index++
) {
  const li = document.createElement("li");
  li.innerHTML = `${bookingRecently[index].bookingTime} - ${bookingRecently[index].start}-${bookingRecently[index].end} (${bookingRecently[index].ticketId})`;
  bookingHistory.appendChild(li);
}

for (
  let index = 0;
  index < (historyActivity.length < 3 ? historyActivity.length : 3);
  index++
) {
  const li = document.createElement("li");
  li.innerHTML = `${historyActivity[index].time} - người dùng ${historyActivity[index].username}-${historyActivity[index].action} `;
  action.appendChild(li);
}
