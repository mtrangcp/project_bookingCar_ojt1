document.addEventListener("DOMContentLoaded", function () {
    const timeRange = document.querySelector(".progress:nth-of-type(1)");
    const priceRange = document.querySelector(".progress:nth-of-type(2)");
    const timeValue = document.createElement("span");
    const priceValue = document.createElement("span");
    timeRange.parentElement.appendChild(timeValue);
    priceRange.parentElement.appendChild(priceValue);
    timeRange.min = 0;
    timeRange.max = 24;
    timeRange.value = 12;
    priceRange.min = 50000;
    priceRange.max = 500000;
    priceRange.value = 250000;
    timeRange.addEventListener("input", function () {
        let hours = this.value.padStart(2, "0"); 
        timeValue.textContent = `Giờ đi: ${hours}:00`;
    });
    priceRange.addEventListener("input", function () {
        priceValue.textContent = `Giá vé từ: ${this.value} đ`;
    });
    timeValue.textContent = `Giờ đi: ${timeRange.value}:00`;
    priceValue.textContent = `Giá vé từ: ${priceRange.value} đ`;
    const busSearch = document.querySelector("input[type='text']");
    const busList = document.querySelectorAll(".leftBoard form div input[type='checkbox']");
    
    busSearch.addEventListener("input", function () {
        const searchValue = this.value.toLowerCase();
        busList.forEach(bus => {
            const label = bus.nextSibling.textContent.trim().toLowerCase();
            bus.parentElement.style.display = label.includes(searchValue) ? "block" : "none";
        });
    });
    document.querySelectorAll(".leftBoard form div input[type='checkbox']").forEach(filter => {
        filter.addEventListener("change", function () {
            let filterText = this.nextSibling.textContent.trim();
            if (this.checked) {
                console.log(`Đã chọn: ${filterText}`);
            } else {
                console.log(`Bỏ chọn: ${filterText}`);
            }
        });
    });
});


// const bottom = document.querySelectorAll(".bottom");
// const img = document.querySelectorAll(".img");
// const busAvailable = document.querySelectorAll(".busAvailable");
// const busImage = document.querySelectorAll(".imageOfBus");
// const cancelPrice = document.querySelectorAll(".cancelPrice");
// const cancelPeriod = document.querySelectorAll(".cancel");
let indexForShow = 0;
let bookingArray = JSON.parse(localStorage.getItem("car")) || [];
const list = document.querySelector(".rightBoard");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const ticketLocal = JSON.parse(localStorage.getItem("ticket")) || {};

function render() {
  list.textContent = "";
  bookingArray.forEach((item, index) => {
    const start = new Date(`2025-04-16T${bookingArray[index].time}:00`);
    const end = new Date(`2025-04-16T${bookingArray[index].expectedTime}:00`);
    if (end < start) {
      end.setDate(end.getDate() + 1);
    }
    const diffTime = Math.abs(end - start);
    //diffTime trả về milisec
    //để lấy thành giờ bth thì chia cho 1000 là số milisec per sec nhân với 60 giây 60 phút
    //để lấy thành phút thì lấy tổng số phút chia cho số giây r lấy dư
    let diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    let diffMinutes = Math.floor((diffTime / (1000 * 60)) % 60);
    let estimateTime = "";
    diffHours = diffHours.toString();
    diffMinutes = diffMinutes.toString();

    estimateTime = `${diffHours < 10 ? "0" + diffHours : diffHours}:${
      diffMinutes < 10 ? "0" + diffMinutes : diffMinutes
    }`;

    const eachItem = document.createElement("div");
    eachItem.classList.add("busAvailable");
    eachItem.setAttribute(`data-id`, index);
    eachItem.innerHTML = `
            <div class="slot">
              <div class="leftSide">
                <img
                  src="../assets/icons/Vipphuonghuy.png"
                  width="100px"
                  height="100px"
                  id="demonstrate"
                />
                <div class="busDetail">
                  <span id="busName">${bookingArray[index].busId}</span>
                  <span id="rate">&#9733; 4.5</span>
                  <span id="vote">&bull; 21 đánh giá</span>
                  <br />
                  <span id="description">Limousine 9 chỗ</span>
                  <br />
                  <div class="align" id="timePeriod">
                    <span id="timeStart">${bookingArray[index].time}</span>
                    <span id="timeEstimate"
                      >&ensp;${estimateTime}'<br /><img
                        src="../assets/icons/from-to2.png.png"
                        width="43px"
                        height="16px"
                    /></span>
                    <span id="timeArrived">${bookingArray[index].expectedTime}</span>
                  </div>
                  <div class="align">
                    <span id="startPlace">${bookingArray[index].start}</span>
                    <span id="arrivePlace">${bookingArray[index].end}</span>
                  </div>
                  <div class="align">
                    <span id="category"
                      >*Thuộc chuyến 21:00 20-11-2024 Hà Nội - Hải Phòng</span
                    >
                    <span id="detail">Thông tin chi tiết</span>
                  </div>
                </div>
              </div>
              <div class="rightSide">
                <div class="price">
                  <span>Từ ${bookingArray[index].price} đ</span>
                  <span>${bookingArray[index].slot} chỗ trống</span>
                </div>
                <div>
                  <span class="carChoosing"
                    ><img src="../assets/icons/variant=3.png" /> Chọn xe</span
                  >
                </div>
              </div>
            </div>
            <div class="bottom">
              <div class="imageOfBus">Hình Ảnh</div>
              <div class="cancelPrice">Phí Hủy</div>
            </div>
            <div class="img">
              <img
                class="imageIllustration"
                src="../assets/images/image 1.png"
              />
            </div>
            <div class="cancel">
              <div class="cancelPeriod">
                <span><strong>Hủy từ</strong></span>
                <span><strong>Đến trước</strong></span>
                <span><strong>Phí hủy</strong></span>
              </div>
              <div class="cancelPeriod">
                <span>Sau khi đặt</span>
                <span>06:45<br />25/11/2024</span>
                <span>0%<br />giá trị đơn hàng</span>
              </div>
              <div class="cancelPeriod">
                <span>06:45<br />25/11/2024</span>
                <span>Giờ khởi hành</span>
                <span>100%<br />giá trị đơn hàng</span>
              </div>
              <div class="cancelPeriod">
                <span>
                  <b>Ghi chú:</b>
                  <br />
                  Phí huỷ sẽ được tính trên giá gốc, không giảm trừ khuyến mãi
                  hoặc giảm giá; đồng thời không vượt quá số tiền quý khách đã
                  thanh toán.
                </span>
              </div>
            </div>
        `;
    eachItem
      .querySelector(".carChoosing")
      .addEventListener("click", function (e) {
        e.stopPropagation();
        Swal.fire({
          title: "Bạn có chắc muốn đặt vé này không?",
          showCancelButton: true,
          confirmButtonText: "Đặt vé",
        }).then((result) => {
          if (result.isConfirmed) {
            Swal.fire("Đặt vé thành công!", "", "success");
            bookingArray = JSON.parse(localStorage.getItem("car"));
            const indexItem = bookingArray.findIndex(
              (item) =>
                item.start == sessionStorage.getItem("start") &&
                item.end == sessionStorage.getItem("end")
            );
            bookingArray[indexItem].slot -= 1;
            localStorage.setItem("car", JSON.stringify(bookingArray));
            const ticketForUser = {
              ticketId: `DK-${Math.floor(Math.random()* 100)}`,
              start:  `${sessionStorage.getItem("start")}`,
              end:  `${sessionStorage.getItem("end")}`,
              time: `${bookingArray[indexItem].time}`,
              expectedTime: `${bookingArray[indexItem].expectedTime}`,
              slot: `${Math.floor(Math.random()* bookingArray[indexItem].slot)}`
            }
            if(!ticketLocal[currentUser.email]){
              ticketLocal[currentUser.email] = [];
            }
            ticketLocal[currentUser.email].push(ticketForUser);
            console.log(ticketLocal);
            localStorage.setItem("ticket", JSON.stringify(ticketLocal));
            filterHeader();
            render();
          }
        });
      });
    eachItem.addEventListener("click", function () {
      eachItem.querySelector(".bottom").classList.toggle("active");
      eachItem.querySelector(".cancelPrice").classList.remove("choosing");
      eachItem.querySelector(".imageOfBus").classList.remove("choosing");
      eachItem
        .querySelector(".cancelPeriod")
        .classList.remove("activeForBlockElement");
      eachItem.querySelector(".img").classList.remove("active");
      eachItem
        .querySelector(".cancel")
        .classList.remove("activeForBlockElement");
    });
    eachItem
      .querySelector(".cancelPrice")
      .addEventListener("click", function (e) {
        e.stopPropagation();
        eachItem.querySelector(".cancelPrice").classList.toggle("choosing");
        eachItem.querySelector(".imageOfBus").classList.remove("choosing");
        eachItem.querySelector(".img").classList.remove("active");
        eachItem
          .querySelector(".cancel")
          .classList.toggle("activeForBlockElement");
      });
    eachItem
      .querySelector(".imageOfBus")
      .addEventListener("click", function (e) {
        e.stopPropagation();
        eachItem.querySelector(".cancelPrice").classList.remove("choosing");
        eachItem.querySelector(".imageOfBus").classList.toggle("choosing");
        eachItem.querySelector(".img").classList.toggle("active");
        eachItem
          .querySelector(".cancel")
          .classList.remove("activeForBlockElement");
      });
    eachItem.querySelector("#detail").addEventListener("click", function (e) {
      e.stopPropagation();
      Swal.fire({
        title: `Chi tiết Xe `,
        html: `
        <p><strong>Tên xe:</strong> ${bookingArray[index].busId}</p>
        <p><strong>Điểm xuất phát:</strong> ${bookingArray[index].start}</p>
        <p><strong>Điểm đến:</strong> ${bookingArray[index].end}</p>
        <p><strong>Thời gian khởi hành:</strong> ${bookingArray[index].time}</p>
        <p><strong>Thời gian đến dự kiến:</strong> ${bookingArray[index].expectedTime}</p>
        <p><strong>Giá tiền:</strong> ${bookingArray[index].price} đ</p>
        <p><strong>Chỗ trống:</strong> ${bookingArray[index].slot}</p>
      `,
        confirmButtonText: "Đóng",
      });
    });
    list.appendChild(eachItem);
  });
}

render();

const start = document.querySelector("#start");
const end = document.querySelector("#end");
start.textContent = `${sessionStorage.getItem("start")}`;
end.textContent = `${sessionStorage.getItem("end")}`;
document.querySelector("#departure").textContent = `${sessionStorage.getItem(
  "start"
)}`;
document.querySelector("#destination").textContent = `${sessionStorage.getItem(
  "end"
)}`;
window.addEventListener("beforeunload", function () {
  sessionStorage.removeItem("start");
  sessionStorage.removeItem("end");
});
function filterHeader() {
  bookingArray = bookingArray.filter(
    (item) =>
      item.start == sessionStorage.getItem("start") &&
      item.end == sessionStorage.getItem("end")
  );
}
filterHeader();

render();
