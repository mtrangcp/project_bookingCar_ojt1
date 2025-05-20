let indexForShow = 0;
let bookingArray = JSON.parse(localStorage.getItem("car")) || [];
const list = document.querySelector(".rightBoard");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const ticketLocal = JSON.parse(localStorage.getItem("ticket")) || [];
const bookingRecently =
  JSON.parse(localStorage.getItem("bookingRecently")) || [];
const historyActivity =
  JSON.parse(localStorage.getItem("historyActivity")) || [];

//    thời gian -> phút
function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

// giá vé -> số
function parsePrice(price) {
  const cleanedPrice = price.replace(/[.,]/g, "");
  return parseInt(cleanedPrice, 10);
}

function filterData() {
  let filteredArray = JSON.parse(localStorage.getItem("car")) || [];

  // điểm đi và điểm đến
  filteredArray = filteredArray.filter(
    (item) =>
      item.start === sessionStorage.getItem("start") &&
      item.end === sessionStorage.getItem("end")
  );

  const timeRange = document.querySelector("#rangeTime");
  if (timeRange) {
    const maxTime = parseInt(timeRange.max) || 1439; // 23:59 in minutes
    const minTime = parseInt(timeRange.min) || 0; // 00:00 in minutes
    const selectedTime = parseInt(timeRange.value) || maxTime;
    filteredArray = filteredArray.filter((item) => {
      const timeInMinutes = timeToMinutes(item.time);
      return timeInMinutes >= minTime && timeInMinutes <= selectedTime;
    });
  }

  const priceRange = document.querySelector("#rangePrice");
  if (priceRange) {
    const maxPrice = parseInt(priceRange.max) || 1000000;
    const minPrice = parseInt(priceRange.min) || 0;
    const selectedPrice = parseInt(priceRange.value) || maxPrice;
    filteredArray = filteredArray.filter((item) => {
      const price = parsePrice(item.price);
      return price >= minPrice && price <= selectedPrice;
    });
  }

  const busIdInput = document.querySelector("#searchCar");
  if (busIdInput && busIdInput.value.trim()) {
    const searchTerm = busIdInput.value.trim().toLowerCase();
    filteredArray = filteredArray.filter((item) =>
      item.busId.toLowerCase().includes(searchTerm)
    );
  }

  return filteredArray;
}

// Hàm sắp xếp dữ liệu
function sortData(data) {
  const hourSort = document.querySelector("#hourSortSelect").value;
  const priceSort = document.querySelector("#priceSortSelect").value;

  let sortedArray = [...data];

  // Sắp xếp theo giờ đi
  if (hourSort !== "all") {
    sortedArray.sort((a, b) => {
      const timeA = timeToMinutes(a.time);
      const timeB = timeToMinutes(b.time);
      return hourSort === "asc" ? timeA - timeB : timeB - timeA;
    });
  }

  // Sắp xếp theo giá vé
  if (priceSort !== "all") {
    sortedArray.sort((a, b) => {
      const priceA = parsePrice(a.price);
      const priceB = parsePrice(b.price);
      return priceSort === "asc" ? priceA - priceB : priceB - priceA;
    });
  }

  return sortedArray;
}

// Hàm cập nhật nhãn hiển thị giá trị thanh trượt
function updateRangeLabels() {
  const timeRange = document.querySelector("#rangeTime");
  const timeValue = document.querySelector("#timeValue");
  if (timeRange && timeValue) {
    const minutes = parseInt(timeRange.value);
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    timeValue.textContent = `${hours < 10 ? "0" + hours : hours}:${
      mins < 10 ? "0" + mins : mins
    }`;
  }

  const priceRange = document.querySelector("#rangePrice");
  const priceValue = document.querySelector("#priceValue");
  if (priceRange && priceValue) {
    priceValue.textContent = `${parseInt(priceRange.value).toLocaleString()} đ`;
  }
}

function render() {
  // Lọc và sắp xếp dữ liệu
  const filteredData = filterData();
  bookingArray = sortData(filteredData);

  list.textContent = "";
  if (bookingArray.length === 0) {
    list.innerHTML = "<p>Không tìm thấy chuyến xe phù hợp.</p>";
    return;
  }

  bookingArray.forEach((item, index) => {
    const currentTime = new Date().toLocaleString("en-US");
    const start = new Date(`2025-04-16T${item.time}:00`);
    const end = new Date(`2025-04-16T${item.expectedTime}:00`);
    if (end < start) {
      end.setDate(end.getDate() + 1);
    }
    const diffTime = Math.abs(end - start);
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffTime / (1000 * 60)) % 60);
    const estimateTime = `${diffHours < 10 ? "0" + diffHours : diffHours}:${
      diffMinutes < 10 ? "0" + diffMinutes : diffMinutes
    }`;

    const eachItem = document.createElement("div");
    eachItem.classList.add("busAvailable");
    eachItem.setAttribute(`data-id`, index);
    eachItem.innerHTML = `
      <div class="slot">
        <div class="leftSide">
          <img src="../assets/icons/Vipphuonghuy.png" width="100px" height="100px" id="demonstrate" />
          <div class="busDetail">
            <span id="busName">${item.busId}</span>
            <span id="rate">★ 4.5</span>
            <span id="vote">• 21 đánh giá</span>
            <br />
            <span id="description">Limousine 9 chỗ</span>
            <br />
            <div class="align" id="timePeriod">
              <span id="timeStart">${item.time}</span>
              <span id="timeEstimate"> ${estimateTime}'<br /><img src="../assets/icons/from-to2.png.png" width="43px" height="16px" /></span>
              <span id="timeArrived">${item.expectedTime}</span>
            </div>
            <div class="align">
              <span id="startPlace">${item.start}</span>
              <span id="arrivePlace">${item.end}</span>
            </div>
            <div class="align">
              <span id="category">*Thuộc chuyến 21:00 20-11-2024 ${item.start} - ${item.end}</span>
              <span id="detail">Thông tin chi tiết</span>
            </div>
          </div>
        </div>
        <div class="rightSide">
          <div class="price">
            <span>Từ ${item.price} đ</span>
            <span>${item.slot} chỗ trống</span>
          </div>
          <div>
            <span class="carChoosing"><img src="../assets/icons/variant=3.png" /> Đặt vé</span>
          </div>
        </div>
      </div>
      <div class="bottom">
        <div class="imageOfBus">Hình Ảnh</div>
        <div class="cancelPrice">Phí Hủy</div>
      </div>
      <div class="img">
        <img class="imageIllustration" src="../assets/images/image 1.png" />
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
          <span>0%<br />giá trị đơn hàng</span>
        </div>
        <div class="cancelPeriod">
          <span>06:45<br />25/11/2024</span>
          <span>Giờ khởi hành</span>
          <span>100%<br />giá trị đơn hàng</span>
        </div>
        <div class="cancelPeriod">
          <span>
            <b>Ghi chú:</b><br />
            Phí huỷ sẽ được tính trên giá gốc, không giảm trừ khuyến mãi hoặc giảm giá; đồng thời không vượt quá số tiền quý khách đã thanh toán.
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

            const originalArray = JSON.parse(localStorage.getItem("car")) || [];
            const indexItem = originalArray.findIndex(
              (bus) =>
                bus.start === item.start &&
                bus.end === item.end &&
                bus.time === item.time &&
                bus.busId === item.busId
            );
            if (indexItem !== -1) {
              originalArray[indexItem].slot =
                parseInt(originalArray[indexItem].slot) - 1;
              localStorage.setItem("car", JSON.stringify(originalArray));
              bookingArray[index].slot = parseInt(bookingArray[index].slot) - 1;
            }
            ticketLocal.push({
              ticketId: `DK-${Math.floor(Math.random() * 100)}`,
              start: item.start,
              end: item.end,
              time: item.time,
              expectedTime: item.expectedTime,
              slot: Math.floor(Math.random() * parseInt(item.slot)),
              username: currentUser?.username || "Khách",
              phone: currentUser?.phone || "N/A",
            });
            bookingRecently.unshift({
              start: item.start,
              end: item.end,
              ticketId: `DK-${Math.floor(Math.random() * 100)}`,
              bookingTime: currentTime,
            });
            historyActivity.unshift({
              action: "đặt vé",
              username: currentUser?.username || "Khách",
              time: new Date().toLocaleString("en-US"),
            });
            localStorage.setItem(
              "historyActivity",
              JSON.stringify(historyActivity)
            );
            localStorage.setItem(
              "bookingRecently",
              JSON.stringify(bookingRecently)
            );
            localStorage.setItem("ticket", JSON.stringify(ticketLocal));
            render();
          }
        });
      });
    eachItem.addEventListener("click", function () {
      eachItem.querySelector(".bottom").classList.toggle("active");
      eachItem.querySelector(".cancelPrice").classList.remove("choosing");
      eachItem.querySelector(".imageOfBus").classList.remove("choosing");
      eachItem
        .querySelector(".cancel")
        .classList.remove("activeForBlockElement");
      eachItem.querySelector(".img").classList.remove("active");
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
        title: `Chi tiết Xe`,
        html: `
          <p><strong>Tên xe:</strong> ${item.busId}</p>
          <p><strong>Điểm xuất phát:</strong> ${item.start}</p>
          <p><strong>Điểm đến:</strong> ${item.end}</p>
          <p><strong>Thời gian khởi hành:</strong> ${item.time}</p>
          <p><strong>Thời gian đến dự kiến:</strong> ${item.expectedTime}</p>
          <p><strong>Giá tiền:</strong> ${item.price} đ</p>
          <p><strong>Chỗ trống:</strong> ${item.slot}</p>
        `,
        confirmButtonText: "Đóng",
      });
    });
    list.appendChild(eachItem);
  });

  updateRangeLabels();
}

const start = document.querySelector("#start");
const end = document.querySelector("#end");
const departure = document.querySelector("#departure");
const destination = document.querySelector("#destination");
if (start && end && departure && destination) {
  start.textContent = sessionStorage.getItem("start") || "Chưa chọn";
  end.textContent = sessionStorage.getItem("end") || "Chưa chọn";
  departure.textContent =
    sessionStorage.getItem("start") || "Chọn Điểm Khởi Hành";
  destination.textContent = sessionStorage.getItem("end") || "Chọn Điểm Đến";
}

// Cài đặt giá trị min, max cho range input
const timeRange = document.querySelector("#rangeTime");
if (timeRange) {
  timeRange.min = 0;
  timeRange.max = 1439;
  timeRange.value = 1439;
}

const priceRange = document.querySelector("#rangePrice");
if (priceRange) {
  const prices = (JSON.parse(localStorage.getItem("car")) || []).map((item) =>
    parsePrice(item.price)
  );
  priceRange.min = prices.length ? Math.min(...prices) : 0;
  priceRange.max = prices.length ? Math.max(...prices) : 1000000;
  priceRange.value = priceRange.max;
}

// input lọc và select sắp xếp
document.querySelector("#hourSortSelect")?.addEventListener("change", render);
document.querySelector("#priceSortSelect")?.addEventListener("change", render);
document.querySelector("#rangeTime")?.addEventListener("input", render);
document.querySelector("#rangePrice")?.addEventListener("input", render);
document.querySelector("#searchCar")?.addEventListener("input", render);

render();
