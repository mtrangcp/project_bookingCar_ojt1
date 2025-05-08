<<<<<<< HEAD
document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        Swal.fire({
            title: 'Chuyển trang!',
            text: `Bạn đã chọn: ${link.textContent}`,
            icon: 'info',
            confirmButtonText: 'Tiếp tục'
        }).then((result) => {
            if (result.isConfirmed) {
                // Chỉ thực hiện điều hướng sau khi người dùng bấm "Tiếp tục"
                window.location.href = '../pages/passenger.html'; 
            }
        });
    });
});
=======
const carLocals = JSON.parse(localStorage.getItem("car")) || [
  {
    busId: "BX-001",
    start: "Hà Nội",
    end: "Hải Phòng",
    time: "08:00",
    status: "Đang chạy",
  },

  {
    busId: "BX-002",
    start: "Hà Nội",
    end: "Đà Nẵng",
    time: "10:00",
    status: "Chờ khởi hành",
  },

  {
    busId: "BX-003",
    start: "Vĩnh Phúc",
    end: "TP-HCM",
    time: "09:00",
    status: "Đã hoàn thành",
  },
];
const busStatus = document.querySelectorAll(".status");
busStatus.forEach((bus) => {
  if (bus.textContent == "Đang chạy") {
    bus.classList.add("ongoing");
  } else if (bus.textContent == "Chờ khởi hành") {
    bus.classList.add("waiting");
  } else if (bus.textContent == "Đã hoàn thành") {
    bus.classList.add("finish");
  }
});
document.querySelectorAll(".btn-view").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const busId = link
      .closest("tr")
      .querySelector("td:nth-child(1)").textContent;
    const start = link
      .closest("tr")
      .querySelector("td:nth-child(2)").textContent;
    const arrival = link
      .closest("tr")
      .querySelector("td:nth-child(3)").textContent;
    const timeStart = link
      .closest("tr")
      .querySelector("td:nth-child(4)").textContent;
    const status = link
      .closest("tr")
      .querySelector("td:nth-child(5)").textContent;
    Swal.fire({
      title: "Chi tiết hành khách",
      html: `<strong>Mã chuyến xe:</strong> ${busId}<br>
                 <strong>Điểm khởi hành:</strong> ${start}<br>
                 <strong>Điểm đến:</strong> ${arrival}<br>
                 <strong>Thời gian:</strong> ${timeStart}<br>
                 <strong>Trạng thái:</strong> ${status}`,
      icon: "info",
      confirmButtonText: "Đóng",
    });
  });
});
const table = document.querySelector(".table tbody");
function render() {
  table.textContent = "";
  carLocals.forEach((car, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${car.busId}</td>
        <td>${car.start}</td>
        <td>${car.end}</td>
        <td style="text-align: center;">${car.time}</td>
        <td class="status">${car.status}</td>
        <td class="option">
        <button class="action-btn edit">✏️</button>
        <button class="action-btn delete">🗑️</button>
        <button class="btn-view">Xem chi tiết</button>
        </td>
        `;
    row
      .querySelector(".edit")
      .addEventListener("click", function () {        
        Swal.fire({
          title: "Sửa chuyến xe",
          html: `
              <input id="busId" class="swal2-input" placeholder="Mã chuyến xe" value="${car.busId}">
              <input id="start" class="swal2-input" placeholder="Điểm đi" value="${car.start}">
              <input id="end" class="swal2-input" placeholder="Điểm đến" value="${car.end}">
              <input id="time" class="swal2-input" placeholder="Thời gian" value="${car.time}">
              <select id="status" class="swal2-input">
                    <option value="Đang chạy">Đang chạy</option>
                    <option value="Chờ khởi hành">Chờ khởi hành</option>
                    <option value="Đã hoàn thành">Đã hoàn thành</option>
              </select>
            `,
          confirmButtonText: "Sửa",
          showCancelButton: true,
          preConfirm: () => {
            const busId = document.getElementById("busId").value.trim();
            const start = document
              .getElementById("start")
              .value.trim();
            const end = document.getElementById("end").value.trim();
            const time = document.getElementById("time").value.trim();
            const status = document.getElementById("status").value;

            if (!busId || !start || !end|| !time || !status) {
              Swal.showValidationMessage("Vui lòng điền đầy đủ thông tin!");
            }

            return { busId, start, end, time, status };
          },
        }).then((result) => {
          if (result.isConfirmed){
            Object.assign(carLocals[index], result.value);
            render();
            Swal.fire("Thành công!", "Thông tin chuyến xe đã được sửa.", "success");
          }
        });
      });
      row.querySelector('.delete').addEventListener('click', (event) => {
          Swal.fire({
            title: 'Xóa chuyến xe',
            text: `Bạn có chắc chắn muốn xóa ${car.busId}?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy'
          }).then(result => {
            if (result.isConfirmed) {
              carLocals.splice(index, 1);
              render();
              Swal.fire('Thành công!', 'Khách hàng đã được xóa.', 'success');
            }
        });
      });
    table.appendChild(row);
  });
}
render();
>>>>>>> 8341a41ecbb105c4db150d923d74ca11477de5e2
