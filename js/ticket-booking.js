document.querySelectorAll(".btn-view").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const customerName = link
      .closest("tr")
      .querySelector("td:nth-child(2)").textContent;
    const route = link
      .closest("tr")
      .querySelector("td:nth-child(3)").textContent;
    const busId = link
      .closest("tr")
      .querySelector("td:nth-child(4)").textContent;
    const status = link
      .closest("tr")
      .querySelector("td:nth-child(5)").textContent;
    Swal.fire({
      title: "Chi tiết hành khách",
      html: `<strong>Tên khách hàng:</strong> ${customerName}<br>
               <strong>Số lượng ghế:</strong> ${route}<br>
               <strong>Mã xe:</strong> ${busId}<br>
               <strong>Trạng thái:</strong> ${status}`,
      icon: "info",
      confirmButtonText: "Đóng",
    });
  });
});
