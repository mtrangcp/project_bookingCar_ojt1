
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
    const timeEnd = link
      .closest("tr")
      .querySelector("td:nth-child(5)").textContent;
    const status = link
      .closest("tr")
      .querySelector("td:nth-child(6)").textContent;

document.addEventListener("DOMContentLoaded", () => {
  const table = document.querySelector(".itinerary-table tbody");
  const addButton = document.querySelector(".btn-add");

  let itineraries = JSON.parse(localStorage.getItem("itineraries")) || [
    {
      busId: "BX-101",
      start: "Hà Nội",
      end: "Hải Phòng",
      departureTime: "08:00",
      arrivalTime: "10:30",
      status: "Đang chạy",
    },
    {
      busId: "BX-203",
      start: "Đà Nẵng",
      end: "TP.HCM",
      departureTime: "09:45",
      arrivalTime: "21:30",
      status: "Chờ khởi hành",
    },
    {
      busId: "BX-305",
      start: "Hà Nội",
      end: "Cần Thơ",
      departureTime: "14:00",
      arrivalTime: "05:00",
      status: "Đã hoàn thành",
    },
  ];

  function saveToLocalStorage() {
    localStorage.setItem("itineraries", JSON.stringify(itineraries));
  }

  function render() {
    table.innerHTML = "";
    itineraries.forEach((itinerary, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${itinerary.busId}</td>
        <td>${itinerary.start}</td>
        <td>${itinerary.end}</td>
        <td>${itinerary.departureTime}</td>
        <td>${itinerary.arrivalTime}</td>
        <td class="${itinerary.status === "Đang chạy" ? "running" : itinerary.status === "Chờ khởi hành" ? "pending" : "completed"}">${itinerary.status}</td>
        <td>
          <button class="btn-view" data-index="${index}">Xem chi tiết</button>
          <button class="btn-edit" data-index="${index}">Sửa</button>
          <button class="btn-delete" data-index="${index}">Xóa</button>
        </td>
      `;
      table.appendChild(row);
    });
    saveToLocalStorage();
  }
function addItinerary() {
    Swal.fire({
        title: "Thêm Lịch Trình Mới",
        html: `
            <input id="busId" class="swal2-input" placeholder="Mã chuyến">
            <input id="start" class="swal2-input" placeholder="Điểm xuất phát">
            <input id="end" class="swal2-input" placeholder="Điểm đến">
            <input id="departureTime" type="time" class="swal2-input" placeholder="Thời gian khởi hành">
            <input id="arrivalTime" type="time" class="swal2-input" placeholder="Thời gian đến dự kiến">
            <select id="status" class="swal2-input">
                <option value="Đang chạy">Đang chạy</option>
                <option value="Chờ khởi hành">Chờ khởi hành</option>
                <option value="Đã hoàn thành">Đã hoàn thành</option>
            </select>
        `,
        confirmButtonText: "Thêm",
        showCancelButton: true,
        preConfirm: () => {
            const busId = document.getElementById("busId").value.trim();
            const start = document.getElementById("start").value.trim();
            const end = document.getElementById("end").value.trim();
            const departureTime = document.getElementById("departureTime").value.trim();
            const arrivalTime = document.getElementById("arrivalTime").value.trim();
            const status = document.getElementById("status").value;

            // Kiểm tra không để trống
            if (!busId || !start || !end || !departureTime || !arrivalTime) {
                Swal.showValidationMessage("Vui lòng điền đầy đủ thông tin!");
                return false;
            }

            // Kiểm tra Mã chuyến chỉ chứa chữ cái và số
            if (!/^[A-Za-z0-9_-]+$/.test(busId)) {
                Swal.showValidationMessage("Mã chuyến chỉ được chứa chữ cái, số và dấu gạch ngang!");
                return false;
            }

            // Kiểm tra Điểm xuất phát và Điểm đến không được giống nhau
            if (start === end) {
                Swal.showValidationMessage("Điểm xuất phát và Điểm đến không thể giống nhau!");
                return false;
            }

            // Kiểm tra Thời gian đến phải lớn hơn Thời gian khởi hành
            if (departureTime >= arrivalTime) {
                Swal.showValidationMessage("Thời gian đến dự kiến phải lớn hơn Thời gian khởi hành!");
                return false;
            }

            return { busId, start, end, departureTime, arrivalTime, status };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            itineraries.push(result.value);
            render();
            Swal.fire("Thành công!", "Lịch trình mới đã được thêm.", "success");
        }
    });
}
  function editItinerary(index) {
    const itinerary = itineraries[index];
    Swal.fire({
      title: "Chỉnh Sửa Lịch Trình",
      html: `
        <input id="busId" class="swal2-input" value="${itinerary.busId}">
        <input id="start" class="swal2-input" value="${itinerary.start}">
        <input id="end" class="swal2-input" value="${itinerary.end}">
        <input id="departureTime" class="swal2-input" value="${itinerary.departureTime}">
        <input id="arrivalTime" class="swal2-input" value="${itinerary.arrivalTime}">
        <select id="status" class="swal2-input">
          <option value="Đang chạy" ${itinerary.status === "Đang chạy" ? "selected" : ""}>Đang chạy</option>
          <option value="Chờ khởi hành" ${itinerary.status === "Chờ khởi hành" ? "selected" : ""}>Chờ khởi hành</option>
          <option value="Đã hoàn thành" ${itinerary.status === "Đã hoàn thành" ? "selected" : ""}>Đã hoàn thành</option>
        </select>
      `,
      confirmButtonText: "Lưu thay đổi",
      showCancelButton: true,
      preConfirm: () => {
        return {
          busId: document.getElementById("busId").value.trim(),
          start: document.getElementById("start").value.trim(),
          end: document.getElementById("end").value.trim(),
          departureTime: document.getElementById("departureTime").value.trim(),
          arrivalTime: document.getElementById("arrivalTime").value.trim(),
          status: document.getElementById("status").value,
        };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        itineraries[index] = result.value;
        render();
        Swal.fire("Thành công!", "Lịch trình đã được cập nhật.", "success");
      }
    });
  }

  function deleteItinerary(index) {
    Swal.fire({
      title: "Bạn có chắc chắn muốn xóa lịch trình này?",
      showCancelButton: true,
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
    }).then((result) => {
      if (result.isConfirmed) {
        itineraries.splice(index, 1);
        render();
        Swal.fire("Đã xóa!", "Lịch trình đã bị xóa.", "success");
      }
    });
  }

  function viewItinerary(index) {
    const itinerary = itineraries[index];
    Swal.fire({
      title: `Chi tiết Lịch Trình ${itinerary.busId}`,
      html: `
        <p><strong>Mã chuyến:</strong> ${itinerary.busId}</p>
        <p><strong>Điểm xuất phát:</strong> ${itinerary.start}</p>
        <p><strong>Điểm đến:</strong> ${itinerary.end}</p>
        <p><strong>Thời gian khởi hành:</strong> ${itinerary.departureTime}</p>
        <p><strong>Thời gian đến dự kiến:</strong> ${itinerary.arrivalTime}</p>
        <p><strong>Trạng thái:</strong> ${itinerary.status}</p>
      `,
      confirmButtonText: "Đóng",
    });
  }

  // Event listeners
  addButton.addEventListener("click", addItinerary);

  table.addEventListener("click", (event) => {
    const index = event.target.getAttribute("data-index");
    if (event.target.classList.contains("btn-edit")) {
      editItinerary(index);
    } else if (event.target.classList.contains("btn-delete")) {
      deleteItinerary(index);
    } else if (event.target.classList.contains("btn-view")) {
      viewItinerary(index);
    }
  });

  render();
});
