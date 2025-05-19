const table = document.querySelector(".itinerary-table tbody");
const addButton = document.querySelector(".btn-add");

let itineraries = JSON.parse(localStorage.getItem("ticket")) || [];

function render() {
  table.innerHTML = "";
  itineraries.forEach((itinerary, index) => {
    const nowDate = new Date().toISOString().split("T")[0];
    const timeStart = new Date(`${nowDate}T${itinerary.time}:00`);
    const timeEnd = new Date(`${nowDate}T${itinerary.expectedTime}:00`);
    const now = new Date();
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>BX-10${index + 1}</td>
      <td>${itinerary.start}</td>
      <td>${itinerary.end}</td>
      <td style="text-align: center">${itinerary.time}</td>
      <td style="text-align: center">${itinerary.expectedTime}</td>
      <td class="${
        timeStart < now && timeEnd > now
          ? "running"
          : timeStart > now
          ? "pending"
          : timeEnd < now
          ? "completed"
          : "unexpected"
      }">${
      timeStart < now && timeEnd > now
        ? "Đang chạy"
        : timeStart > now
        ? "Chờ khởi hành"
        : timeEnd < now
        ? "Đã hoàn thành"
        : "Không xác định"
    }</td>
      <td>
      <button class="btn-view" data-index="${index}">Xem chi tiết</button>
      <button class="btn-delete" data-index="${index}">Xóa</button>
      </td>
      `;
    row.querySelector(".btn-delete").addEventListener("click", function () {
      Swal.fire({
        title: "Bạn có chắc chắn muốn xóa lịch trình này?",
        showCancelButton: true,
        confirmButtonText: "Xóa",
        cancelButtonText: "Hủy",
      }).then((result) => {
        if (result.isConfirmed) {
          itineraries.splice(index, 1);
          localStorage.setItem("ticket", JSON.stringify(itineraries));
          render();
          Swal.fire("Đã xóa!", "Lịch trình đã bị xóa.", "success");
        }
      });
    });
    row.querySelector(".btn-view").addEventListener("click", function () {
      Swal.fire({
        title: `Chi tiết Lịch Trình ${
          row.querySelector("td:nth-child(1)").textContent
        }`,
        html: `
        <p><strong>Mã chuyến:</strong> ${
          row.querySelector("td:nth-child(1)").textContent
        }</p>
        <p><strong>Điểm xuất phát:</strong> ${itinerary.start}</p>
        <p><strong>Điểm đến:</strong> ${itinerary.end}</p>
        <p><strong>Thời gian khởi hành:</strong> ${itinerary.time}</p>
        <p><strong>Thời gian đến dự kiến:</strong> ${itinerary.expectedTime}</p>
        <p><strong>Trạng thái:</strong> ${
          row.querySelector("td:nth-child(6)").textContent
        }</p>
      `,
        confirmButtonText: "Đóng",
      });
    });
    table.appendChild(row);
  });
}
// function addItinerary() {
//     Swal.fire({
//         title: "Thêm Lịch Trình Mới",
//         html: `
//             <input id="busId" class="swal2-input" placeholder="Mã chuyến">
//             <input id="start" class="swal2-input" placeholder="Điểm xuất phát">
//             <input id="end" class="swal2-input" placeholder="Điểm đến">
//             <input id="time" type="time" class="swal2-input" placeholder="Thời gian khởi hành">
//             <input id="expectedTime" type="time" class="swal2-input" placeholder="Thời gian đến dự kiến">
//             <select id="status" class="swal2-input">
//                 <option value="Đang chạy">Đang chạy</option>
//                 <option value="Chờ khởi hành">Chờ khởi hành</option>
//                 <option value="Đã hoàn thành">Đã hoàn thành</option>
//             </select>
//         `,
//         confirmButtonText: "Thêm",
//         showCancelButton: true,
//         preConfirm: () => {
//             const busId = document.getElementById("busId").value.trim();
//             const start = document.getElementById("start").value.trim();
//             const end = document.getElementById("end").value.trim();
//             const time = document.getElementById("time").value.trim();
//             const expectedTime = document.getElementById("expectedTime").value.trim();
//             const status = document.getElementById("status").value;

//             // Kiểm tra không để trống
//             if (!busId || !start || !end || !time || !expectedTime) {
//                 Swal.showValidationMessage("Vui lòng điền đầy đủ thông tin!");
//                 return false;
//             }

//             // Kiểm tra Mã chuyến chỉ chứa chữ cái và số
//             if (!/^[A-Za-z0-9_-]+$/.test(busId)) {
//                 Swal.showValidationMessage("Mã chuyến chỉ được chứa chữ cái, số và dấu gạch ngang!");
//                 return false;
//             }

//             // Kiểm tra Điểm xuất phát và Điểm đến không được giống nhau
//             if (start === end) {
//                 Swal.showValidationMessage("Điểm xuất phát và Điểm đến không thể giống nhau!");
//                 return false;
//             }

//             // Kiểm tra Thời gian đến phải lớn hơn Thời gian khởi hành
//             if (time >= expectedTime) {
//                 Swal.showValidationMessage("Thời gian đến dự kiến phải lớn hơn Thời gian khởi hành!");
//                 return false;
//             }

//             return { busId, start, end, time, expectedTime, status };
//         }
//     }).then((result) => {
//         if (result.isConfirmed) {
//             itineraries.push(result.value);
//             render();
//             Swal.fire("Thành công!", "Lịch trình mới đã được thêm.", "success");
//         }
//     });
// }
// function editItinerary(index) {
//   const itinerary = itineraries[index];
//   Swal.fire({
//     title: "Chỉnh Sửa Lịch Trình",
//     html: `
//       <input id="busId" class="swal2-input disabled" value="${
//         document.querySelector("td:nth-child(0)").textContent
//       }" disabled>
//       <input id="start" class="swal2-input disabled" value="${
//         itinerary.start
//       }" disabled>
//       <input id="end" class="swal2-input disabled" value="${
//         itinerary.end
//       }" disabled>
//       <input id="time" class="swal2-input disabled" value="${
//         itinerary.time
//       }" disabled>
//       <input id="expectedTime" class="swal2-input disabled" value="${
//         itinerary.expectedTime
//       }" disabled>
//       <select id="status" class="swal2-input">
//         <option value="Đang chạy" ${
//           itinerary.status === "Đang chạy" ? "selected" : ""
//         }>Đang chạy</option>
//         <option value="Chờ khởi hành" ${
//           itinerary.status === "Chờ khởi hành" ? "selected" : ""
//         }>Chờ khởi hành</option>
//         <option value="Đã hoàn thành" ${
//           itinerary.status === "Đã hoàn thành" ? "selected" : ""
//         }>Đã hoàn thành</option>
//       </select>
//     `,
//     confirmButtonText: "Lưu thay đổi",
//     showCancelButton: true,
//     preConfirm: () => {
//       return {
//         busId: document.getElementById("busId").value.trim(),
//         start: document.getElementById("start").value.trim(),
//         end: document.getElementById("end").value.trim(),
//         time: document.getElementById("time").value.trim(),
//         expectedTime: document.getElementById("expectedTime").value.trim(),
//         status: document.getElementById("status").value,
//       };
//     },
//   }).then((result) => {
//     if (result.isConfirmed) {
//       itineraries[index] = result.value;
//       render();
//       Swal.fire("Thành công!", "Lịch trình đã được cập nhật.", "success");
//     }
//   });
// }

// function deleteItinerary(index) {
//   Swal.fire({
//     title: "Bạn có chắc chắn muốn xóa lịch trình này?",
//     showCancelButton: true,
//     confirmButtonText: "Xóa",
//     cancelButtonText: "Hủy",
//   }).then((result) => {
//     if (result.isConfirmed) {
//       itineraries.splice(index, 1);
//       render();
//       Swal.fire("Đã xóa!", "Lịch trình đã bị xóa.", "success");
//     }
//   });
// }

// function viewItinerary(index) {
//   const itinerary = itineraries[index];
//   Swal.fire({
//     title: `Chi tiết Lịch Trình ${itinerary.busId}`,
//     html: `
//       <p><strong>Mã chuyến:</strong> ${itinerary.busId}</p>
//       <p><strong>Điểm xuất phát:</strong> ${itinerary.start}</p>
//       <p><strong>Điểm đến:</strong> ${itinerary.end}</p>
//       <p><strong>Thời gian khởi hành:</strong> ${itinerary.time}</p>
//       <p><strong>Thời gian đến dự kiến:</strong> ${itinerary.expectedTime}</p>
//       <p><strong>Trạng thái:</strong> ${itinerary.status}</p>
//     `,
//     confirmButtonText: "Đóng",
//   });
// }

// Event listeners
// addButton.addEventListener("click", addItinerary);

// table.addEventListener("click", (event) => {
//   const index = event.target.getAttribute("data-index");
//   if (event.target.classList.contains("btn-edit")) {
//     editItinerary(index);
//   } else if (event.target.classList.contains("btn-delete")) {
//     deleteItinerary(index);
//   } else if (event.target.classList.contains("btn-view")) {
//     viewItinerary(index);
//   }
// });

render();
function sortTime() {
  const selection = document.querySelector("#sortByTime").value;

  if (selection === `Thời gian tăng dần`) {
    itineraries.sort((a, b) => {
      return (
        new Date(`2025-05-19T${a.time}:00`) -
        new Date(`2025-05-19T${b.time}:00`)
      );
    });
    render();
  } else if (selection === "Thời gian giảm dần") {
    itineraries.sort((a, b) => {
      return (
        new Date(`2025-05-19T${b.time}:00`) -
        new Date(`2025-05-19T${a.time}:00`)
      );
    });
    render();
  } else {
    itineraries = JSON.parse(localStorage.getItem("ticket")) || [];
    render();
  }
}
// row.querySelector(".btn-edit").addEventListener("click", function () {
//   Swal.fire({
//     title: "Chỉnh Sửa Lịch Trình",
//     html: `
//         <input id="busId" class="swal2-input disabled" value="${
//           row.querySelector("td:nth-child(1)").textContent
//         }" disabled>
//         <input id="start" class="swal2-input disabled" value="${
//           itinerary.start
//         }" disabled>
//         <input id="end" class="swal2-input disabled" value="${
//           itinerary.end
//         }" disabled>
//         <input id="time" class="swal2-input disabled" value="${
//           itinerary.time
//         }" disabled>
//         <input id="expectedTime" class="swal2-input disabled" value="${
//           itinerary.expectedTime
//         }" disabled>
//         <select id="status" class="swal2-input">
//           <option value="Đang chạy" ${
//             itinerary.status === "Đang chạy" ? "selected" : ""
//           }>Đang chạy</option>
//           <option value="Chờ khởi hành" ${
//             itinerary.status === "Chờ khởi hành" ? "selected" : ""
//           }>Chờ khởi hành</option>
//           <option value="Đã hoàn thành" ${
//             itinerary.status === "Đã hoàn thành" ? "selected" : ""
//           }>Đã hoàn thành</option>
//         </select>
//       `,
//     confirmButtonText: "Lưu thay đổi",
//     showCancelButton: true,
//     preConfirm: () => {
//       return {
//         busId: document.getElementById("busId").value.trim(),
//         start: document.getElementById("start").value.trim(),
//         end: document.getElementById("end").value.trim(),
//         time: document.getElementById("time").value.trim(),
//         expectedTime: document.getElementById("expectedTime").value.trim(),
//         status: document.getElementById("status").value,
//       };
//     },
//   }).then((result) => {
//     if (result.isConfirmed) {
//       itineraries[index] = result.value;
//       console.log(itineraries[index]);

//       render();
//       Swal.fire("Thành công!", "Lịch trình đã được cập nhật.", "success");
//     }
//   });
// });
