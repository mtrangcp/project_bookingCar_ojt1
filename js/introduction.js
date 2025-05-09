document.querySelector('.submit-button').addEventListener('click', function () {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    const contactInfo = {
        name,
        email,
        phone,
        message
    };

    localStorage.setItem('contactFormData', JSON.stringify(contactInfo));

    // Hiển thị thông báo thành công với SweetAlert2
    Swal.fire({
        title: "Gửi thành công!",
        text: "Thông tin của bạn đã được lưu.",
        icon: "success",
        confirmButtonText: "Đóng"
    });
});
function toggleMenu() {
    const menu = document.getElementById('sideMenu');
    menu.classList.toggle('open');
}
