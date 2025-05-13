let carLocals = JSON.parse(localStorage.getItem("car")) || [
  {
    busId: "Vip Phương Huy",
    start: "Hà Nội",
    end: "Hải Phòng",
    time: "08:00",
    expectedTime: "10:00",
    price: "200.000",
  },
  {
    busId: "Vip Phương Huy",
    start: "Hà Nội",
    end: "Đà Nẵng",
    time: "10:00",
    expectedTime: "17:00",
    price: "200.000",
  },
  {
    busId: "Vip Phương Huy",
    start: "Vĩnh Phúc",
    end: "Hồ Chí Minh",
    time: "09:00",
    expectedTime: "02:00",
    price: "200.000",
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
function saveToLocalStorage() {
    localStorage.setItem("car", JSON.stringify(carLocals));
  }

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
        <td>${car.time}</td>
        <td>${car.expectedTime}</td>
        <td>${car.price}</td>
        <td class="option">
        <button class="action-btn edit">✏️</button>
        <button class="action-btn delete">🗑️</button>
        <button class="btn-view">Xem chi tiết</button>
        </td>
        `;
    row.querySelector(".edit").addEventListener("click", function () {
      Swal.fire({
        title: "Sửa chuyến xe",
        html: `
            <input id="busId" class="swal2-input" value="${car.busId}">
            <input id="start" class="swal2-input" value="${car.start}">
            <input id="end" class="swal2-input" value="${car.end}">
            <input id="time" class="swal2-input" value="${car.time}">
            <input id="expectedTime" class="swal2-input" value="${car.expectedTime}">
            <input id="price" class="swal2-input" value="${car.price}">
            
          `,
        confirmButtonText: "Lưu",
        showCancelButton: true,
        preConfirm: () => {
          return {
            busId: document.getElementById("busId").value.trim(),
            start: document.getElementById("start").value.trim(),
            end: document.getElementById("end").value.trim(),
            time: document.getElementById("time").value.trim(),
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
            <p><strong>Tên chuyến xe:</strong> ${car.busId}</p>
            <p><strong>Điểm đi:</strong> ${car.start}</p>
            <p><strong>Điểm đến:</strong> ${car.end}</p>
            <p><strong>Thời gian:</strong> ${car.time}</p>
            <p><strong>Thời gian kết thúc:</strong> ${car.expectedTime}</p>
            <p><strong>Giá:</strong> ${car.price} đ</p>
          `,
        confirmButtonText: "Đóng",
      });
    });
    table.appendChild(row);

  });

  saveToLocalStorage();
}
function addCar() {
  Swal.fire({
    title: "Thêm chuyến xe mới",
    html: `
            <input id="busId" class="swal2-input" placeholder="Tên chuyến xe">
            <select name="city" id="start">
                <option value="">-- Chọn tỉnh/thành phố --</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="Hồ Chí Minh">Hồ Chí Minh</option>
                <option value="Hải Phòng">Hải Phòng</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
                <option value="Cần Thơ">Cần Thơ</option>
                <option value="An Giang">An Giang</option>
                <option value="Bà Rịa - Vũng Tàu">Bà Rịa - Vũng Tàu</option>
                <option value="Bắc Giang">Bắc Giang</option>
                <option value="Bắc Kạn">Bắc Kạn</option>
                <option value="Bạc Liêu">Bạc Liêu</option>
                <option value="Bắc Ninh">Bắc Ninh</option>
                <option value="Bến Tre">Bến Tre</option>
                <option value="Bình Định">Bình Định</option>
                <option value="Bình Dương">Bình Dương</option>
                <option value="Bình Phước">Bình Phước</option>
                <option value="Bình Thuận">Bình Thuận</option>
                <option value="Cà Mau">Cà Mau</option>
                <option value="Cao Bằng">Cao Bằng</option>
                <option value="Đắk Lắk">Đắk Lắk</option>
                <option value="Đắk Nông">Đắk Nông</option>
                <option value="Điện Biên">Điện Biên</option>
                <option value="Đồng Nai">Đồng Nai</option>
                <option value="Đồng Tháp">Đồng Tháp</option>
                <option value="Gia Lai">Gia Lai</option>
                <option value="Hà Giang">Hà Giang</option>
                <option value="Hà Nam">Hà Nam</option>
                <option value="Hà Tĩnh">Hà Tĩnh</option>
                <option value="Hải Dương">Hải Dương</option>
                <option value="Hậu Giang">Hậu Giang</option>
                <option value="Hòa Bình">Hòa Bình</option>
                <option value="Hưng Yên">Hưng Yên</option>
                <option value="Khánh Hòa">Khánh Hòa</option>
                <option value="Kiên Giang">Kiên Giang</option>
                <option value="Kon Tum">Kon Tum</option>
                <option value="Lai Châu">Lai Châu</option>
                <option value="Lâm Đồng">Lâm Đồng</option>
                <option value="Lạng Sơn">Lạng Sơn</option>
                <option value="Lào Cai">Lào Cai</option>
                <option value="Long An">Long An</option>
                <option value="Nam Định">Nam Định</option>
                <option value="Nghệ An">Nghệ An</option>
                <option value="Ninh Bình">Ninh Bình</option>
                <option value="Ninh Thuận">Ninh Thuận</option>
                <option value="Phú Thọ">Phú Thọ</option>
                <option value="Phú Yên">Phú Yên</option>
                <option value="Quảng Bình">Quảng Bình</option>
                <option value="Quảng Nam">Quảng Nam</option>
                <option value="Quảng Ngãi">Quảng Ngãi</option>
                <option value="Quảng Ninh">Quảng Ninh</option>
                <option value="Quảng Trị">Quảng Trị</option>
                <option value="Sóc Trăng">Sóc Trăng</option>
                <option value="Sơn La">Sơn La</option>
                <option value="Tây Ninh">Tây Ninh</option>
                <option value="Thái Bình">Thái Bình</option>
                <option value="Thái Nguyên">Thái Nguyên</option>
                <option value="Thanh Hóa">Thanh Hóa</option>
                <option value="Thừa Thiên Huế">Thừa Thiên Huế</option>
                <option value="Tiền Giang">Tiền Giang</option>
                <option value="Trà Vinh">Trà Vinh</option>
                <option value="Tuyên Quang">Tuyên Quang</option>
                <option value="Vĩnh Long">Vĩnh Long</option>
                <option value="Vĩnh Phúc">Vĩnh Phúc</option>
                <option value="Yên Bái">Yên Bái</option>
              </select>
            <select name="city" id="end">
                <option value="">-- Chọn tỉnh/thành phố --</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="Hồ Chí Minh">Hồ Chí Minh</option>
                <option value="Hải Phòng">Hải Phòng</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
                <option value="Cần Thơ">Cần Thơ</option>
                <option value="An Giang">An Giang</option>
                <option value="Bà Rịa - Vũng Tàu">Bà Rịa - Vũng Tàu</option>
                <option value="Bắc Giang">Bắc Giang</option>
                <option value="Bắc Kạn">Bắc Kạn</option>
                <option value="Bạc Liêu">Bạc Liêu</option>
                <option value="Bắc Ninh">Bắc Ninh</option>
                <option value="Bến Tre">Bến Tre</option>
                <option value="Bình Định">Bình Định</option>
                <option value="Bình Dương">Bình Dương</option>
                <option value="Bình Phước">Bình Phước</option>
                <option value="Bình Thuận">Bình Thuận</option>
                <option value="Cà Mau">Cà Mau</option>
                <option value="Cao Bằng">Cao Bằng</option>
                <option value="Đắk Lắk">Đắk Lắk</option>
                <option value="Đắk Nông">Đắk Nông</option>
                <option value="Điện Biên">Điện Biên</option>
                <option value="Đồng Nai">Đồng Nai</option>
                <option value="Đồng Tháp">Đồng Tháp</option>
                <option value="Gia Lai">Gia Lai</option>
                <option value="Hà Giang">Hà Giang</option>
                <option value="Hà Nam">Hà Nam</option>
                <option value="Hà Tĩnh">Hà Tĩnh</option>
                <option value="Hải Dương">Hải Dương</option>
                <option value="Hậu Giang">Hậu Giang</option>
                <option value="Hòa Bình">Hòa Bình</option>
                <option value="Hưng Yên">Hưng Yên</option>
                <option value="Khánh Hòa">Khánh Hòa</option>
                <option value="Kiên Giang">Kiên Giang</option>
                <option value="Kon Tum">Kon Tum</option>
                <option value="Lai Châu">Lai Châu</option>
                <option value="Lâm Đồng">Lâm Đồng</option>
                <option value="Lạng Sơn">Lạng Sơn</option>
                <option value="Lào Cai">Lào Cai</option>
                <option value="Long An">Long An</option>
                <option value="Nam Định">Nam Định</option>
                <option value="Nghệ An">Nghệ An</option>
                <option value="Ninh Bình">Ninh Bình</option>
                <option value="Ninh Thuận">Ninh Thuận</option>
                <option value="Phú Thọ">Phú Thọ</option>
                <option value="Phú Yên">Phú Yên</option>
                <option value="Quảng Bình">Quảng Bình</option>
                <option value="Quảng Nam">Quảng Nam</option>
                <option value="Quảng Ngãi">Quảng Ngãi</option>
                <option value="Quảng Ninh">Quảng Ninh</option>
                <option value="Quảng Trị">Quảng Trị</option>
                <option value="Sóc Trăng">Sóc Trăng</option>
                <option value="Sơn La">Sơn La</option>
                <option value="Tây Ninh">Tây Ninh</option>
                <option value="Thái Bình">Thái Bình</option>
                <option value="Thái Nguyên">Thái Nguyên</option>
                <option value="Thanh Hóa">Thanh Hóa</option>
                <option value="Thừa Thiên Huế">Thừa Thiên Huế</option>
                <option value="Tiền Giang">Tiền Giang</option>
                <option value="Trà Vinh">Trà Vinh</option>
                <option value="Tuyên Quang">Tuyên Quang</option>
                <option value="Vĩnh Long">Vĩnh Long</option>
                <option value="Vĩnh Phúc">Vĩnh Phúc</option>
                <option value="Yên Bái">Yên Bái</option>
              </select>
            <input id="time" class="swal2-input" type="time" placeholder="Thời gian khởi hành">
            <input id="expectedTime" class="swal2-input" type="time" placeholder="Thời gian kết thúc">
            <input id ="price" class="swal2-input" type="number">
        `,
    confirmButtonText: "Thêm",
    showCancelButton: true,
    preConfirm: () => {
      const busId = document.getElementById("busId").value.trim();
      const start = document.getElementById("start").value.trim();
      const end = document.getElementById("end").value.trim();
      const time = document.getElementById("time").value.trim();
      const expectedTime = document.getElementById("expectedTime").value.trim();
      const price = document.getElementById("price").value.trim();

      // Kiểm tra các trường không được để trống
      if (!busId || !start || !end || !time || !expectedTime || !price) {
        Swal.showValidationMessage("Vui lòng điền đầy đủ thông tin!");
        return false;
      }

      // Kiểm tra Mã chuyến xe chỉ chứa chữ cái và số
      if (!/^[A-Za-zÀ-ỹà-ỹ0-9 ]+$/.test(busId)) {
        Swal.showValidationMessage("Mã chuyến xe chỉ được chứa chữ cái và số!");
        return false;
      }

      // Kiểm tra Điểm đi và Điểm đến không được trùng nhau
      if (start === end) {
        Swal.showValidationMessage("Điểm đi và Điểm đến không thể giống nhau!");
        return false;
      }

      return { busId, start, end, time, expectedTime, price };
    },
  }).then((result) => {
    if (result.isConfirmed) {
      carLocals.push(result.value);
      render();
      Swal.fire("Thành công!", "Thông tin chuyến xe đã được sửa.", "success");
    }
  });
  row.querySelector(".delete").addEventListener("click", (event) => {
    Swal.fire({
      title: "Xóa chuyến xe",
      text: `Bạn có chắc chắn muốn xóa ${car.busId}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
    }).then((result) => {
      if (result.isConfirmed) {
        carLocals.splice(index, 1);
        render();
        Swal.fire("Thành công!", "Khách hàng đã được xóa.", "success");
      }
    });
  });
  table.appendChild(row);
}
render();
