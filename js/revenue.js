  // Dữ liệu biểu đồ doanh thu
      const ctx = document.getElementById("revenueChart").getContext("2d");
      const revenueChart = new Chart(ctx, {
        type: "line",
        data: {
          labels: ["03/05", "04/05", "05/05"],
          datasets: [
            {
              label: "Doanh Thu (VND)",
              data: [15800000, 10200000, 12500000],
              borderColor: "blue",
              backgroundColor: "lightblue",
              fill: true,
            },
          ],
        },
      });

      // Xử lý sự kiện Sửa
      document.querySelectorAll(".btn-edit").forEach((button, index) => {
        button.addEventListener("click", () => {
          const row = button.closest("tr");
          const date = row.querySelector("td:nth-child(1)").innerText;
          const revenue = row.querySelector("td:nth-child(2)").innerText;
          const ticketsSold = row.querySelector("td:nth-child(3)").innerText;

          // Hiển thị thông tin sửa bằng SweetAlert2
          Swal.fire({
            title: "Sửa thông tin doanh thu",
            html: `
              <p>Ngày: ${date}</p>
              <p>Doanh Thu: ${revenue}</p>
              <p>Số Vé Bán Ra: ${ticketsSold}</p>
              <input type="text" id="newRevenue" class="swal2-input" placeholder="Sửa doanh thu" value="${revenue}">
              <input type="text" id="newTickets" class="swal2-input" placeholder="Sửa số vé bán ra" value="${ticketsSold}">
            `,
            confirmButtonText: "Lưu thay đổi",
            preConfirm: () => {
              const newRevenue = document.getElementById("newRevenue").value;
              const newTickets = document.getElementById("newTickets").value;
              if (!newRevenue || !newTickets) {
                Swal.showValidationMessage("Vui lòng điền đầy đủ thông tin");
                return false;
              }
              // Cập nhật thông tin trong bảng
              row.querySelector("td:nth-child(2)").innerText = newRevenue;
              row.querySelector("td:nth-child(3)").innerText = newTickets;
              return true;
            },
          });
        });
      });

      // Xử lý sự kiện Xóa
      document.querySelectorAll(".btn-delete").forEach((button) => {
        button.addEventListener("click", () => {
          const row = button.closest("tr");
          const date = row.querySelector("td:nth-child(1)").innerText;

          // Cảnh báo xóa bằng SweetAlert2
          Swal.fire({
            title: "Bạn có chắc chắn muốn xóa?",
            text: `Bạn đang xóa doanh thu của ngày ${date}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Xóa",
          }).then((result) => {
            if (result.isConfirmed) {
              // Xóa dòng
              row.remove();
              Swal.fire("Đã xóa!", "Dữ liệu doanh thu đã bị xóa.", "success");
            }
          });
        });
      });