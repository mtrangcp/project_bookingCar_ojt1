const itemsPerPage = 8;
const coachItems = Array.from(document.querySelectorAll(".list-coach .item"));
const pageButtons = document.querySelectorAll(".list-btn button");
const prevBtn = document.querySelector(".btn-group button:first-child");
const nextBtn = document.querySelector(".btn-group button:last-child");

let currentPage = 1;
const totalPages = Math.ceil(coachItems.length / itemsPerPage);

const trademarkArray = JSON.parse(localStorage.getItem("trademarkArray")) || [];

function showPage(page) {
  currentPage = page;
  // Ẩn tất cả
  coachItems.forEach((item, index) => {
    item.style.display =
      index >= (page - 1) * itemsPerPage && index < page * itemsPerPage
        ? "flex"
        : "none";
  });
  pageButtons.forEach((btn) => btn.classList.remove("btn-active"));
  pageButtons.forEach((btn) => {
    if (btn.textContent === page.toString()) {
      btn.classList.add("btn-active");
    }
  });
}
pageButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const pageNum = parseInt(btn.textContent);
    if (!isNaN(pageNum)) {
      showPage(pageNum);
    }
  });
});

// Nút prev
prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    showPage(currentPage - 1);
  }
});

// Nút next
nextBtn.addEventListener("click", () => {
  if (currentPage < totalPages) {
    showPage(currentPage + 1);
  }
});

const listCoach = document.querySelector(".list-coach");
const items = document.querySelectorAll(".list-coach .item");
showPage(1);
const trademarkList = document.querySelector(".list-coach");

function render(){
    trademarkList.textContent = "";
    trademarkArray.forEach((item, index) => {
        const eachItem = document.createElement("div");
        eachItem.classList.add("item");
        eachItem.innerHTML = `
          <img src="${trademarkArray[index].image}" alt="nha xe1" />
          <div class="info">
            <p class="title-coach">${trademarkArray[index].name}</p>
            <div class="location">
              <img src="../assets/icons/location.png" alt="location" />
              <p>
                ${trademarkArray[index].address}
              </p>
            </div>
          </div>
        `
        trademarkList.appendChild(eachItem);
    })
}
render();