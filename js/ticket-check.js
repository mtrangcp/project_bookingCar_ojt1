function confirmCancel(ticketID) {
  Swal.fire({
    title: "Bạn có chắc chắn?",
    text: `Bạn sắp hủy vé: ${ticketID}. Hành động này không thể hoàn tác!`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Vâng, hủy!",
    cancelButtonText: "Không, giữ nguyên!",
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire("Đã hủy!", `Vé ${ticketID} đã được hủy thành công.`, "success");
    }
  });
}
const mockTickets = JSON.parse(localStorage.getItem("ticket")) || [];

const currentUser = JSON.parse(localStorage.getItem("currentUser")) || [];

const historyActivity = JSON.parse(localStorage.getItem("historyActivity")) || [];

document.addEventListener("DOMContentLoaded", () => {
  const checkButton = document.querySelector(".ticket-form button");

  checkButton.addEventListener("click", () => {
    const ticketCode = document.querySelector(
      ".ticket-form input:nth-child(2)"
    ).value;
    const phoneNumber = document.querySelector(
      ".ticket-form input:nth-child(3)"
    ).value;

    if (!ticketCode || !phoneNumber) {
      Swal.fire({
        icon: "warning",
        title: "Thiếu thông tin!",
        text: "Vui lòng nhập đầy đủ mã vé và số điện thoại.",
      });
      return;
    }
    const ticket = mockTickets.find(
      (t) => t.ticketId === ticketCode && t.phone === phoneNumber
    );

    if (ticket) {
      const ticketIndex = mockTickets.findIndex(
        (t) => t.ticketId === ticketCode && t.phone === phoneNumber
      );

      const busLocals = JSON.parse(localStorage.getItem("car")) || [];
      let busIndex = 0;
      if (ticketIndex) {
        busIndex = busLocals.findIndex(
          (t) =>
            t.start == mockTickets[ticketIndex].start &&
            t.end == mockTickets[ticketIndex].end
        );
      }
      const nowDate = new Date().toISOString().split("T")[0];
      const timeStart = new Date(
        `${nowDate}T${mockTickets[ticketIndex].time}:00`
      );
      const timeEnd = new Date(
        `${nowDate}T${mockTickets[ticketIndex].expectedTime}:00`
      );
      const now = new Date();
      Swal.fire({
        title: "Tìm thấy vé?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Xác nhận",
        denyButtonText: `Hủy vé`,
        icon: "success",
        html: `
            <span><strong>Mã vé:</strong> ${
              mockTickets[ticketIndex].ticketId
            }</span><br>
            <span><strong>Tuyến:</strong> ${mockTickets[ticketIndex].start} - ${
          mockTickets[ticketIndex].end
        }</span><br>
            <span><strong>Thời gian:</strong> ${
              mockTickets[ticketIndex].time
            } - ${mockTickets[ticketIndex].expectedTime}</span><br>
            <span><strong>Tình trạng:</strong> ${
              timeStart < now && timeEnd > now
                ? "Đang chạy"
                : timeStart > now
                ? "Chờ khởi hành"
                : timeEnd < now
                ? "Đã hoàn thành"
                : "Không xác định"
            }</span>
        `,
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire("Xác nhận vé!", "", "success");
        } else if (result.isDenied) {
          Swal.fire({
            title: "Bạn có chắc chắn muốn hủy vé?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Có, hủy ngay",
            cancelButtonText: "Không",
          }).then((confirmResult) => {
            if (confirmResult.isConfirmed) {
              if (currentUser.phone == mockTickets[ticketIndex].phone) {
                mockTickets.splice(ticketIndex, 1);
                localStorage.setItem("ticket", JSON.stringify(mockTickets));
                busLocals[busIndex].slot += 1;
                localStorage.setItem("car", JSON.stringify(busLocals));
                historyActivity.unshift({
                  action: "hủy vé",
                  username: mockTickets[ticketIndex].username,
                  time: new Date().toLocaleString("en-US"),
                });
                localStorage.setItem("historyActivity", JSON.stringify(historyActivity));
                Swal.fire("Hủy vé thành công", "", "success");
              } else {
                Swal.fire("Bạn không phải quyền hủy vé này!!!", "", "warning");
              }
            } else {
              Swal.fire("Vé chưa được hủy", "", "success");
            }
          });
        }
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Không tìm thấy vé!",
        text: "Vui lòng kiểm tra lại mã vé và số điện thoại.",
      });
    }
  });

  // Xử lý tìm kiếm vé
  const searchButton = document.getElementById("searchButton");
  searchButton.addEventListener("click", () => {
    Swal.fire({
      title: "Nhập tuyến đường hoặc mã vé cần tìm:",
      input: "text",
      showCancelButton: true,
      confirmButtonText: "Tìm kiếm",
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        Swal.fire({
          icon: "info",
          title: "Đang tìm kiếm...",
          text: `Tìm kiếm thông tin cho: ${result.value}`,
        });
      }
    });
  });
});
