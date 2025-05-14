let trademarkArray = JSON.parse(localStorage.getItem("trademarkArray")) || [];
let btnPerPages = document.querySelector(".listBtnPage");
let btnPre = document.querySelector("#btnPre");
let btnNext = document.querySelector("#btnNext");

let currPage = 1;
let totalPerPage = 8;
let totalRecord = trademarkArray.length;
let totalPages = Math.ceil(totalRecord / totalPerPage);

renderListData(trademarkArray);

function renderListData(array) {
  let listTrademark = document.querySelector(".list-coach");
  listTrademark.innerHTML = "";

  const start = (currPage - 1) * totalPerPage;
  const end = totalPerPage * currPage;
  const result = array.slice(start, end);

  listTrademark.innerHTML = result
    .map((item) => {
      return `
            <div class="item">
              <img src="${item.image}" alt="nha xe1" />
              <div class="info">
                <p class="title-coach">${item.name}</p>
                <div class="location">
                  <img src="../assets/icons/location.png" alt="location" />
                  <p>${item.address}</p>
                </div>
              </div>
            </div>
        `;
    })
    .join("");

  renderPages();
}

function renderPages() {
  btnPerPages.innerHTML = "";
  trademarkArray = JSON.parse(localStorage.getItem("trademarkArray")) || [];
  totalRecord = trademarkArray.length;
  totalPages = Math.ceil(totalRecord / totalPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btnElement = document.createElement("button");
    btnElement.textContent = i;

    if (currPage === i) {
      btnElement.classList.add("btn-active");
    }

    btnElement.addEventListener("click", function () {
      currPage = i;
      renderListData(trademarkArray);
    });

    btnPerPages.appendChild(btnElement);
  }
  btnPre.disabled = currPage === 1;
  btnPre.classList.toggle("disabled", currPage === 1);

  btnNext.disabled = currPage === totalPages;
  btnNext.classList.toggle("disabled", currPage === totalPages);
}

btnPre.addEventListener("click", function () {
  if (currPage > 1) {
    currPage--;
    renderListData(trademarkArray);
  }
});

btnNext.addEventListener("click", function () {
  if (currPage < totalPages) {
    currPage++;
    renderListData(trademarkArray);
  }
});
