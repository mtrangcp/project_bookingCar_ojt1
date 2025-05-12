// const bottom = document.querySelectorAll(".bottom");
// const img = document.querySelectorAll(".img");
// const busAvailable = document.querySelectorAll(".busAvailable");
// const busImage = document.querySelectorAll(".imageOfBus");
// const cancelPrice = document.querySelectorAll(".cancelPrice");
// const cancelPeriod = document.querySelectorAll(".cancel");
let indexForShow = 0;
const bookingArray = JSON.parse(localStorage.getItem("itineraries")) || [];
const list = document.querySelector(".rightBoard");
console.log(
  bookingArray[0].departureTime[0] + bookingArray[0].departureTime[1]
);

function render() {
  list.textContent = "";
  bookingArray.forEach((item, index) => {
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
                    <span id="timeStart">${
                      bookingArray[index].departureTime
                    }</span>
                    <span id="timeEstimate"
                      >&ensp;${
                        bookingArray[index].arrivalTime -
                        bookingArray[index].departureTime
                      }'<br /><img
                        src="../assets/icons/from-to2.png.png"
                        width="43px"
                        height="16px"
                    /></span>
                    <span id="timeArrived">${
                      bookingArray[index].arrivalTime
                    }</span>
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
                  <span>Từ 220.000 đ</span>
                  <span>10 chỗ trống</span>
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
    eachItem.addEventListener("click", function () {    
      eachItem.querySelector(".bottom").classList.toggle("active");
      eachItem.querySelector(".cancelPrice").classList.remove("choosing");
      eachItem.querySelector(".imageOfBus").classList.remove("choosing");
      eachItem
        .querySelector(".cancelPeriod")
        .classList.remove("activeForBlockElement");
      eachItem.querySelector(".img").classList.remove("active");
    });
    eachItem.querySelector(".cancelPrice").addEventListener("click", function (e) {
      e.stopPropagation();
      eachItem.querySelector(".cancelPrice").classList.toggle("choosing");
      eachItem.querySelector(".imageOfBus").classList.remove("choosing");
      eachItem.querySelector(".img").classList.remove("active");
      eachItem.querySelector(".cancel").classList.toggle("activeForBlockElement");
    });
    eachItem.querySelector(".imageOfBus").addEventListener("click", function (e) {
      e.stopPropagation();
      eachItem.querySelector(".cancelPrice").classList.remove("choosing");
      eachItem.querySelector(".imageOfBus").classList.toggle("choosing");
      eachItem.querySelector(".img").classList.toggle("active");
      eachItem.querySelector(".cancel").classList.remove("activeForBlockElement");
    });
    list.appendChild(eachItem);
  });
}
render();
// busAvailable.forEach((item) => {
//   item.addEventListener("click", function () {
//     indexForShow = item.getAttribute("data-id");
//     bottom[indexForShow].classList.toggle("active");
//     cancelPrice[indexForShow].classList.remove("choosing");
//     busImage[indexForShow].classList.remove("choosing");
//     cancelPeriod[indexForShow].classList.remove("activeForBlockElement");
//     img[indexForShow].classList.remove("active");
//   });
// });

// busImage.forEach((bus) => {
//   bus.addEventListener("click", function (e) {
//     e.stopPropagation();
//     eachItem.querySelector(".cancelPrice").classList.remove("choosing");
//     eachItem.querySelector("#busImage").classList.toggle("choosing");
//     eachItem
//       .querySelector(".cancelPeriod")
//       .classList.remove("activeForBlockElement");
//     eachItem.querySelector(".img").classList.toggle("active");
//   });
// });

// cancelPrice.forEach((price) => {
//   price.addEventListener("click", function (e) {
//     e.stopPropagation();
//     eachItem.querySelector(".cancelPrice").classList.toggle("choosing");
//     eachItem.querySelector("#busImage").classList.remove("choosing");
//     eachItem
//       .querySelector(".cancelPeriod")
//       .classList.toggle("activeForBlockElement");
//     eachItem.querySelector(".img").classList.remove("active");
//   });
// });
