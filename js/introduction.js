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
    Swal.fire({
        title: "Gửi thành công!",
        text: "Thông tin của bạn đã được gửi đi.",
        icon: "success",
        confirmButtonText: "Đóng"
    });
});