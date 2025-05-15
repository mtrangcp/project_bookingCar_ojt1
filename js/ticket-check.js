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