document.addEventListener("DOMContentLoaded", () => {
const cardsPerPage = 8;
const cards = Array.from(document.querySelectorAll(".route-card"));
const pagination = document.getElementById("pagination");
let currentPage = 1;
const totalPages = Math.ceil(cards.length / cardsPerPage);
function renderCards(page) {
    cards.forEach((card, index) => {
    const start = (page - 1) * cardsPerPage;
    const end = page * cardsPerPage;
    card.style.display = index >= start && index < end ? "block" : "none";
    });
}
function renderPagination() {
    pagination.innerHTML = "";
    const prevBtn = document.createElement("button");
    prevBtn.innerHTML = "&lt;";
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => goToPage(currentPage - 1);
    pagination.appendChild(prevBtn);
    for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement("button");
    pageBtn.textContent = i;
    if (i === currentPage) pageBtn.classList.add("active");
    pageBtn.onclick = () => goToPage(i);
    pagination.appendChild(pageBtn);
    }
    const nextBtn = document.createElement("button");
    nextBtn.innerHTML = "&gt;";
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => goToPage(currentPage + 1);
    pagination.appendChild(nextBtn);
}
function goToPage(page) {
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    renderCards(currentPage);
    renderPagination();
}
renderCards(currentPage);
renderPagination();
});