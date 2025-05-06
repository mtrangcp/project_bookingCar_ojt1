document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        Swal.fire({
            title: 'Chuyển trang!',
            text: `Bạn đã chọn: ${link.textContent}`,
            icon: 'info',
            confirmButtonText: 'Tiếp tục'
        }).then((result) => {
            if (result.isConfirmed) {
                // Chỉ thực hiện điều hướng sau khi người dùng bấm "Tiếp tục"
                window.location.href = '../pages/passenger.html'; 
            }
        });
    });
});
