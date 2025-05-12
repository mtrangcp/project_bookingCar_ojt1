document.addEventListener("DOMContentLoaded", () => {
  const table = document.querySelector(".table tbody");
  const addButton = document.querySelector(".btn-add");

  let carLocals = JSON.parse(localStorage.getItem("car")) || [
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

  function saveToLocalStorage() {
    localStorage.setItem("car", JSON.stringify(carLocals));
  }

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
      table.appendChild(row);

      // Xoá chuyến xe
      row.querySelector(".delete").addEventListener("click", () => {
        Swal.fire({
          title: "Bạn có chắc muốn xoá?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Xoá",
        }).then((result) => {
          if (result.isConfirmed) {
            carLocals.splice(index, 1);
            render();
            Swal.fire("Đã xoá!", "Chuyến xe đã bị xoá.", "success");
          }
        });
      });

      // Chỉnh sửa chuyến xe
      row.querySelector(".edit").addEventListener("click", () => {
        Swal.fire({
          title: "Chỉnh sửa chuyến xe",
          html: `
            <input id="busId" class="swal2-input" value="${car.busId}">
            <input id="start" class="swal2-input" value="${car.start}">
            <input id="end" class="swal2-input" value="${car.end}">
            <input id="time" class="swal2-input" value="${car.time}">
            <select id="status" class="swal2-input">
              <option value="Đang chạy" ${car.status === "Đang chạy" ? "selected" : ""}>Đang chạy</option>
              <option value="Chờ khởi hành" ${car.status === "Chờ khởi hành" ? "selected" : ""}>Chờ khởi hành</option>
              <option value="Đã hoàn thành" ${car.status === "Đã hoàn thành" ? "selected" : ""}>Đã hoàn thành</option>
            </select>
          `,
          confirmButtonText: "Lưu",
          showCancelButton: true,
          preConfirm: () => {
            return {
              busId: document.getElementById("busId").value.trim(),
              start: document.getElementById("start").value.trim(),
              end: document.getElementById("end").value.trim(),
              time: document.getElementById("time").value.trim(),
              status: document.getElementById("status").value,
            };
          },
        }).then((result) => {
          if (result.isConfirmed) {
            carLocals[index] = result.value;
            render();
            Swal.fire("Thành công!", "Chuyến xe đã được cập nhật.", "success");
          }
        });
      });

      // Xem chi tiết chuyến xe
      row.querySelector(".btn-view").addEventListener("click", () => {
        Swal.fire({
          title: "Chi tiết chuyến xe",
          html: `
            <p><strong>Mã chuyến:</strong> ${car.busId}</p>
            <p><strong>Điểm đi:</strong> ${car.start}</p>
            <p><strong>Điểm đến:</strong> ${car.end}</p>
            <p><strong>Thời gian:</strong> ${car.time}</p>
            <p><strong>Trạng thái:</strong> ${car.status}</p>
          `,
          confirmButtonText: "Đóng"
        });
      });
    });

    saveToLocalStorage();
  }

  function addCar() {
    Swal.fire({
      title: "Thêm chuyến xe mới",
      html: `
        <input id="busId" class="swal2-input" placeholder="Mã chuyến xe">
        <input id="start" class="swal2-input" placeholder="Điểm đi">
        <input id="end" class="swal2-input" placeholder="Điểm đến">
        <input id="time" class="swal2-input" placeholder="Thời gian">
        <select id="status" class="swal2-input">
          <option value="Đang chạy">Đang chạy</option>
          <option value="Chờ khởi hành">Chờ khởi hành</option>
          <option value="Đã hoàn thành">Đã hoàn thành</option>
        </select>
      `,
      confirmButtonText: "Thêm",
      showCancelButton: true,
      preConfirm: () => {
        return {
          busId: document.getElementById("busId").value.trim(),
          start: document.getElementById("start").value.trim(),
          end: document.getElementById("end").value.trim(),
          time: document.getElementById("time").value.trim(),
          status: document.getElementById("status").value,
        };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        carLocals.push(result.value);
        render();
        Swal.fire("Thành công!", "Chuyến xe mới đã được thêm.", "success");
      }
    });
  }

  addButton.addEventListener("click", addCar);
  render();
});
