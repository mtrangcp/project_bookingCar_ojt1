document.addEventListener("DOMContentLoaded", () => {
  const table = document.querySelector("table tbody");

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [
    {
      id: "DK-101",
      name: "Nguyễn Văn AA",
      seat: 12,
      ride: "BX-001",
      status: "Xác nhận",
    },
    {
      id: "DK-102",
      name: "Trần Thị BB",
      seat: 8,
      ride: "BX-003",
      status: "Đang xử lý",
    },
    {
      id: "DK-103",
      name: "Lê Văn BD",
      seat: 5,
      ride: "BX-007",
      status: "Hủy bỏ",
    },
  ];

  function saveBookings() {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }

  function render() {
    table.innerHTML = "";
    bookings.forEach((item, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${item.seat}</td>
        <td>${item.ride}</td>
        <td class="${getStatusClass(item.status)}">${item.status}</td>
        <td>
          <button class="btn-view">Xem chi tiết</button>
          <button class="btn-edit">✏️</button>
          <button class="btn-delete">🗑️</button>
        </td>
      `;
      table.appendChild(row);

      // Xem chi tiết
      row.querySelector(".btn-view").addEventListener("click", () => {
        Swal.fire({
          title: "Chi tiết đơn đặt vé",
          html: `
            <p><strong>Mã Đơn:</strong> ${item.id}</p>
            <p><strong>Khách Hàng:</strong> ${item.name}</p>
            <p><strong>Số Ghế:</strong> ${item.seat}</p>
            <p><strong>Chuyến Xe:</strong> ${item.ride}</p>
            <p><strong>Trạng Thái:</strong> ${item.status}</p>
          `,
          confirmButtonText: "Đóng",
        });
      });

      // Xoá
      row.querySelector(".btn-delete").addEventListener("click", () => {
        Swal.fire({
          title: "Xác nhận xoá?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Xoá",
        }).then((result) => {
          if (result.isConfirmed) {
            bookings.splice(index, 1);
            render();
            Swal.fire("Đã xoá", "", "success");
          }
        });
      });

      // Sửa
      row.querySelector(".btn-edit").addEventListener("click", () => {
        Swal.fire({
          title: "Chỉnh sửa đơn",
          html: `
            <input id="id" class="swal2-input" value="${
              item.id
            }" placeholder="Mã đơn">
            <input id="name" class="swal2-input" value="${
              item.name
            }" placeholder="Tên khách hàng">
            <input id="seat" type="number" class="swal2-input" value="${
              item.seat
            }" placeholder="Số ghế">
            <input id="ride" class="swal2-input" value="${
              item.ride
            }" placeholder="Mã chuyến xe">
            <select id="status" class="swal2-input">
              <option value="Xác nhận" ${
                item.status === "Xác nhận" ? "selected" : ""
              }>Xác nhận</option>
              <option value="Đang xử lý" ${
                item.status === "Đang xử lý" ? "selected" : ""
              }>Đang xử lý</option>
              <option value="Hủy bỏ" ${
                item.status === "Hủy bỏ" ? "selected" : ""
              }>Hủy bỏ</option>
            </select>
          `,
          confirmButtonText: "Lưu",
          showCancelButton: true,
          preConfirm: () => {
            return {
              id: document.getElementById("id").value.trim(),
              name: document.getElementById("name").value.trim(),
              seat: parseInt(document.getElementById("seat").value),
              ride: document.getElementById("ride").value.trim(),
              status: document.getElementById("status").value,
            };
          },
        }).then((result) => {
          if (result.isConfirmed) {
            bookings[index] = result.value;
            render();
            Swal.fire("Cập nhật thành công!", "", "success");
          }
        });
      });
    });

    saveBookings();
  }

  function getStatusClass(status) {
    switch (status) {
      case "Xác nhận":
        return "confirmed";
      case "Đang xử lý":
        return "pending";
      case "Hủy bỏ":
        return "canceled";
      default:
        return "";
    }
  }

  // Nút thêm mới
  const btnAdd = document.createElement("button");
  btnAdd.textContent = "➕ Thêm Đơn";
  btnAdd.style.margin = "10px";
  btnAdd.classList.add("btn-add");
  document
    .querySelector(".main-content")
    .insertBefore(btnAdd, document.querySelector("table"));

  btnAdd.addEventListener("click", () => {
    Swal.fire({
      title: "Thêm đơn đặt vé",
      html: `
            <input id="id" class="swal2-input" placeholder="Mã đơn">
            <input id="name" class="swal2-input" placeholder="Tên khách hàng">
            <input id="seat" type="number" class="swal2-input" placeholder="Số ghế">
            <input id="ride" class="swal2-input" placeholder="Mã chuyến xe">
            <select id="status" class="swal2-input">
                <option value="Xác nhận">Xác nhận</option>
                <option value="Đang xử lý">Đang xử lý</option>
                <option value="Hủy bỏ">Hủy bỏ</option>
            </select>
        `,
      confirmButtonText: "Thêm",
      showCancelButton: true,
      preConfirm: () => {
        const id = document.getElementById("id").value.trim();
        const name = document.getElementById("name").value.trim();
        const seat = parseInt(document.getElementById("seat").value);
        const ride = document.getElementById("ride").value.trim();
        const status = document.getElementById("status").value;

        // Kiểm tra không để trống
        if (!id || !name || !seat || !ride) {
          Swal.showValidationMessage("Vui lòng điền đầy đủ thông tin!");
          return false;
        }

        // Kiểm tra Mã đơn chỉ chứa chữ cái và số
        if (!/^[A-Za-z0-9_-]+$/.test(id)) {
          Swal.showValidationMessage(
            "Mã đơn chỉ được chứa chữ cái, số, dấu gạch ngang!"
          );
          return false;
        }

        // Kiểm tra Số ghế phải là số nguyên dương
        if (isNaN(seat) || seat <= 0) {
          Swal.showValidationMessage("Số ghế phải là một số nguyên dương!");
          return false;
        }

        return { id, name, seat, ride, status };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        bookings.push(result.value);
        render();
        Swal.fire("Thêm thành công!", "Đơn đặt vé đã được tạo!", "success");
      }
    });
  });

  render();
});
