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
    Swal.fire({
      title: "Chi tiết hành khách",
      html: `<strong>Mã chuyến xe:</strong> ${busId}<br>
               <strong>Tuyến:</strong> ${start} - ${arrival}<br>
               <strong>Thời gian khởi hành:</strong> ${timeStart}<br>
               <strong>Thời gian kết thúc:</strong> ${timeEnd}<br>
               <strong>Trạng thái:</strong> ${status}`,
      icon: "info",
      confirmButtonText: "Đóng",
    });
  });
});

