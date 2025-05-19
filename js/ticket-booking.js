const table = document.querySelector("table tbody");

let bookings = JSON.parse(localStorage.getItem("ticket")) || [];

function render() {
  table.innerHTML = "";
  bookings.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${item.ticketId}</td>
        <td>${item.username}</td>
        <td>${item.slot}</td>
        <td>${item.start} - ${item.end}</td>
        <td>${item.time} - ${item.expectedTime}</td>
        <td>
          <button class="btn-view">Xem chi tiết</button>
        </td>
      `;
    table.appendChild(row);

    // Xem chi tiết
    row.querySelector(".btn-view").addEventListener("click", () => {
      Swal.fire({
        title: "Chi tiết đơn đặt vé",
        html: `
            <p><strong>Mã Đơn:</strong> ${item.ticketId}</p>
            <p><strong>Khách Hàng:</strong> ${item.username}</p>
            <p><strong>Số Ghế:</strong> ${item.slot}</p>
            <p><strong>Chuyến Xe:</strong> ${item.start} - ${item.end}</p>
            <p><strong>Thời gian:</strong> ${item.time} - ${item.expectedTime}</p>
          `,
        confirmButtonText: "Đóng",
      });
    });
  });
}
render();
function sortTime() {
  const selection = document.querySelector("#sortByTime").value;

  if (selection === `Thời gian tăng dần`) {
    bookings.sort((a, b) => {
      return (
        new Date(`2025-05-19T${a.time}:00`) -
        new Date(`2025-05-19T${b.time}:00`)
      );
    });
    render();
  } else if (selection === "Thời gian giảm dần") {
    bookings.sort((a, b) => {
      return (
        new Date(`2025-05-19T${b.time}:00`) -
        new Date(`2025-05-19T${a.time}:00`)
      );
    });
    render();
  }else{
    bookings = JSON.parse(localStorage.getItem("ticket")) || [];
    render();
  }
}
