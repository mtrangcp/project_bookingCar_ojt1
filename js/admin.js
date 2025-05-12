
  // Dashboard: Cập nhật số liệu thống kê
  const stats = {
    totalPassengers: 2547,
    activeRoutes: 186,
    successRate: 87.5,
    todayRevenue: 847245
  };
  
  function updateDashboard() {
    document.querySelector('.card:nth-child(1) p').textContent = stats.totalPassengers;
    document.querySelector('.card:nth-child(2) p').textContent = stats.activeRoutes;
    document.querySelector('.card:nth-child(3) p').textContent = `${stats.successRate}%`;
    document.querySelector('.card:nth-child(4) p').textContent = `$${stats.todayRevenue.toLocaleString()}`;
  }
  
  document.addEventListener('DOMContentLoaded', updateDashboard);
  
  // Bảng Hành khách: Hiển thị chi tiết hành khách
  document.querySelectorAll('.table tbody a').forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const customerName = link.closest('tr').querySelector('td:nth-child(2)').textContent;
      const route = link.closest('tr').querySelector('td:nth-child(3)').textContent;
      const status = link.closest('tr').querySelector('td:nth-child(4)').textContent;
      Swal.fire({
        title: 'Chi tiết hành khách',
        html: `<strong>Tên:</strong> ${customerName}<br>
               <strong>Tuyến:</strong> ${route}<br>
               <strong>Trạng thái:</strong> ${status}`,
        icon: 'info',
        confirmButtonText: 'Đóng'
      });
    });
  });
  
  // Hủy vé: Xác nhận hành động
  function confirmCancel(ticketID) {
    Swal.fire({
      title: 'Bạn có chắc chắn?',
      text: `Bạn sắp hủy vé: ${ticketID}. Hành động này không thể hoàn tác!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Vâng, hủy!',
      cancelButtonText: 'Không, giữ nguyên!'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire(
          'Đã hủy!',
          `Vé ${ticketID} đã được hủy thành công.`,
          'success'
        );
      }
    });
  }
  
  // Gán sự kiện hủy vé (ví dụ trên trạng thái "Đã hủy")
  document.querySelectorAll('.status.cancelled').forEach(status => {
    const ticketID = status.closest('tr').querySelector('td:nth-child(1)').textContent;
    status.addEventListener('click', () => confirmCancel(ticketID));
  });

  document.getElementById('logout-link').addEventListener('click', (event) => {
    event.preventDefault(); // Ngăn chặn hành vi mặc định của liên kết

    Swal.fire({
        title: 'Bạn có chắc chắn muốn đăng xuất?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Đăng xuất',
        cancelButtonText: 'Hủy'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('currentUser'); // Xóa thông tin đăng nhập nếu có

            Swal.fire({
                title: 'Đã đăng xuất!',
                text: 'Bạn sẽ được chuyển đến trang đăng nhập.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });

            setTimeout(() => {
                window.location.replace('../pages/login.html'); // Chuyển hướng đến trang đăng nhập
            }, 2000);
        }
    });
});
document.querySelector('.avatar').addEventListener('click', (event) => {
    event.stopPropagation(); // Ngăn chặn sự kiện lan ra ngoài
    const dropdown = document.querySelector('.dropdown');
    dropdown.classList.toggle('active'); // Thêm hoặc xóa class "active" khi bấm vào avatar
});

// Đóng dropdown khi click ra ngoài
document.addEventListener('click', (event) => {
    const dropdown = document.querySelector('.dropdown');
    if (!dropdown.contains(event.target) && !event.target.classList.contains('avatar')) {
        dropdown.classList.remove('active'); // Đóng dropdown nếu bấm ra ngoài
    }
});
