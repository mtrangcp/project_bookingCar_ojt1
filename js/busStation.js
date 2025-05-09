
const totalItem = document.querySelectorAll(".item-1");

const itemsPerPage = 8;
const coachItems = Array.from(document.querySelectorAll(".list-coach .item"));
const pageButtons = document.querySelectorAll(".list-btn button");
const prevBtn = document.querySelector(".btn-group button:first-child");
const nextBtn = document.querySelector(".btn-group button:last-child");

let currentPage = 1;
const totalPages = Math.ceil(coachItems.length / itemsPerPage);

function showPage(page) {
currentPage = page;
// Ẩn tất cả
coachItems.forEach((item, index) => {
    item.style.display = (index >= (page - 1) * itemsPerPage && index < page * itemsPerPage)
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
showPage(1);
const busItem = document.querySelectorAll(".list-coach .item");
const busStationImage = document.querySelectorAll(".list-coach .item img");
const busStationName = document.querySelectorAll(".list-coach .item .title-coach");
busItem.forEach((item, index) => {
    item.addEventListener("click", function(){
        const currentBusStation = {
            busUrl: busStationImage[index].src,
            busName: busStationName[index].innerHTML,
        };
        localStorage.setItem("currentBusStation",JSON.stringify(currentBusStation));
        window.location.href = "../pages/article.html";
    })
})
