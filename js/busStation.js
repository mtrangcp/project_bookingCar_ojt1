let busStationArray = JSON.parse(localStorage.getItem("busStationArray")) || [];
let btnPerPages = document.querySelector(".listBtnPage");
let btnPre = document.querySelector("#btnPre");
let btnNext = document.querySelector("#btnNext");

let currPage = 1;
let totalPerPage = 4;
let totalRecord = busStationArray.length;
let totalPages = Math.ceil(totalRecord / totalPerPage);

renderListData(busStationArray);

function renderListData(array) {
  let listStation = document.querySelector("#listData");
  listStation.innerHTML = "";

  const start = (currPage - 1) * totalPerPage;
  const end = totalPerPage * currPage;
  const result = array.slice(start, end);

  listStation.innerHTML = result
    .map((item) => {
      return `
            <div class="item">
              <img src="${item.image}" alt="ben xe2" />

              <div class="info">
                <p class="title-coach">${item.name}</p>
                <div class="location">
                  <p> ${item.description} </p>
                </div>
              </div>
            </div>
        `;
    })
    .join("");

  const busItem = document.querySelectorAll("#listData .item");
  busItem.forEach((item) => {
    item.addEventListener("click", function () {
      console.log(item.innerHTML);
      
      const currentBusStation = {
        busUrl: item.querySelector("img").src,
        busName: item.querySelector(".title-coach").textContent,
      };
      localStorage.setItem(
        "currentBusStation",
        JSON.stringify(currentBusStation)
      );
      window.location.href = "../pages/article.html";
    });
  });

  renderPages();
}

function renderPages() {
  btnPerPages.innerHTML = "";
  busStationArray = JSON.parse(localStorage.getItem("busStationArray")) || [];
  totalRecord = busStationArray.length;
  totalPages = Math.ceil(totalRecord / totalPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btnElement = document.createElement("button");
    btnElement.classList.add("btnPerPage");
    btnElement.textContent = i;

    if (currPage === i) {
      btnElement.classList.add("btn-active");
    }

    btnElement.addEventListener("click", function () {
      currPage = i;
      renderListData(busStationArray);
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
    renderListData(busStationArray);
  }
});

btnNext.addEventListener("click", function () {
  if (currPage < totalPages) {
    currPage++;
    renderListData(busStationArray);
  }
});
