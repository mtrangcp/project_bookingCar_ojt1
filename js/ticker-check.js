document.addEventListener("DOMContentLoaded", () => {
    const checkButton = document.querySelector(".ticket-form button");

    checkButton.addEventListener("click", () => {
        const ticketCode = document.querySelector(".ticket-form input:nth-child(2)").value;
        const phoneNumber = document.querySelector(".ticket-form input:nth-child(3)").value;

        if (!ticketCode || !phoneNumber) {
            Swal.fire({
                icon: "warning",
                title: "Thiếu thông tin!",
                text: "Vui lòng nhập đầy đủ mã vé và số điện thoại.",
            });
            return;
        }

        // Giả lập kiểm tra vé với dữ liệu mẫu
        const mockTickets = [
            { code: "#VE12345", phone: "0901234567", status: "Đã đặt - Chuyến TP HCM - Đà Lạt" },
            { code: "#VE12346", phone: "0987654321", status: "Đã đặt - Chuyến Hà Nội - Hải Phòng" }
        ];

        const ticket = mockTickets.find(t => t.code === ticketCode && t.phone === phoneNumber);
        
        if (ticket) {
            Swal.fire({
                icon: "success",
                title: "Tìm thấy vé!",
                text: `Tình trạng vé: ${ticket.status}`,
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
