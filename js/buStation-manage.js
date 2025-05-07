let busStationArray = JSON.parse(localStorage.getItem("busStationArray")) || [];

let btnAddBusStation = document.querySelector("#btn-create-busStation");
let nameInput = document.querySelector("#add-name-busStation");
let addressInput = document.querySelector("#add-address-busStation");
let describeInput = document.querySelector("#add-describe-busStation");
let imgInput = document.querySelector("#add-img-busStation");
let imgPreview = document.querySelector("#imgPreviewBusStation");
const uploadArea = document.querySelector(".upload-area");

let nameError = document.querySelector("#error-name-busStation");
let addressError = document.querySelector("#error-address-busStation");
let describeError = document.querySelector("#error-describe-busStation");
let imgError = document.querySelector("#error-img-busStation");

// phan trang
let btnPerPages = document.querySelector("#listBtnPage");
let btnPre = document.querySelector("#btnPre");
let btnNext = document.querySelector("#btnNext");

let currPage = 1;
let totalPerPage = 3;
let totalRecord = busStationArray.length;
let totalPages = Math.ceil(totalRecord / totalPerPage);

let qtyStart = document.querySelector("#qtyStart");
let qtyEnd = document.querySelector("#qtyEnd");
let qtyTotal = document.querySelector("#qtyTotal");

renderListBusstation();

const modalCreate = document.querySelector("#createBusStation");
modalCreate.addEventListener("show.bs.modal", function () {
  nameInput.value = "";
  addressInput.value = "";
  describeInput.value = "";
  imgInput.value = "";

  imgPreview.src = "";
  imgPreview.style.display = "none";
  uploadArea.querySelector("label img").style.display = "block";
  uploadArea.querySelector("label p").style.display = "block";
});

addressInput.addEventListener("input", function () {
  addressInput.value.trim()
    ? (addressError.style.display = "none")
    : (addressError.style.display = "block");
});

nameInput.addEventListener("input", function () {
  nameInput.value.trim()
    ? (nameError.style.display = "none")
    : (nameError.style.display = "block");
});

describeInput.addEventListener("input", function () {
  describeInput.value.trim()
    ? (describeError.style.display = "none")
    : (describeError.style.display = "block");
});

imgInput.addEventListener("change", function () {
  if (imgInput.files.length > 0) {
    const file = imgInput.files[0];
    imgError.style.display = "none";

    const reader = new FileReader();
    reader.onload = function (e) {
      imgPreview.src = e.target.result; // Hiển thị preview bằng Base64
      imgPreview.style.display = "block";
      uploadArea.querySelector("label img").style.display = "none";
      uploadArea.querySelector("label p").style.display = "none";
    };
    reader.readAsDataURL(file);
  } else {
    imgError.style.display = "block";
    imgPreview.src = "";
    imgPreview.style.display = "none";
    uploadArea.querySelector("label img").style.display = "block";
    uploadArea.querySelector("label p").style.display = "block";
  }
});

btnAddBusStation.addEventListener("click", function () {
  if (nameInput.value.trim()) {
    if (addressInput.value.trim()) {
      if (describeInput.value.trim()) {
        if (imgInput.files.length > 0) {
          const file = imgInput.files[0];
          const reader = new FileReader();
          reader.onload = function (e) {
            let newObj = {
              name: nameInput.value.trim(),
              address: addressInput.value.trim(),
              description: describeInput.value.trim(),
              image: e.target.result,
            };

            busStationArray.push(newObj);
            localStorage.setItem(
              "busStationArray",
              JSON.stringify(busStationArray)
            );
            renderListBusstation();
            document.querySelector("#btn-close").click();

            console.log("Thêm thành công!");
          };
          reader.readAsDataURL(file);
        } else {
          showCustomToast("Hình ảnh chưa được upload!");
        }
      } else {
        showCustomToast("Mô tả không được để trống!");
      }
    } else {
      showCustomToast("Địa chỉ không được để trống!");
    }
  } else {
    showCustomToast("Tên không được để trống!");
  }
});

function renderListBusstation() {
  let listBusStation = document.querySelector("#listData");
  listBusStation.innerHTML = "";

  const start = (currPage - 1) * totalPerPage;
  const end = totalPerPage * currPage;
  const result = busStationArray.slice(start, end);

  qtyStart.textContent = start + 1;
  qtyEnd.textContent = Math.min(end, totalRecord);
  qtyTotal.textContent = totalRecord;

  listBusStation.innerHTML = result
    .map((item, index) => {
      return `
            <tr>
              <th>${(currPage - 1) * totalPerPage + index + 1}</th>
              <td>
                <img class="img-table" src="${item.image}" alt="ben xe" />
              </td>
              <td class="address">${item.name}</td>
              <td class="address">${item.address}</td>
              <td class="description">
                <div class="detail">
                 ${item.description}
                </div>
              </td>
              <td class="action">
                <i
                  class="fa-solid fa-pen-to-square"
                  data-bs-toggle="modal"
                  data-bs-target="#editTrademark"
                ></i>
                <i class="fa-solid fa-trash"></i>
              </td>
            </tr>
        `;
    })
    .join("");

  renderPages();
}

function renderPages() {
  btnPerPages.innerHTML = "";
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
      // renderPages();
      renderListBusstation();
    });

    btnPerPages.appendChild(btnElement);
  }

  console.log("currPage: ", currPage);

  btnPre.disabled = currPage === 1;
  btnPre.style.setProperty(
    "pointer-events",
    currPage === 1 ? "none" : "auto",
    "important"
  );
  btnPre.style.setProperty(
    "opacity",
    currPage === 1 ? "0.5" : "1",
    "important"
  );
  btnNext.disabled = currPage === totalPages;
  btnNext.style.setProperty(
    "pointer-events",
    currPage === totalPages ? "none" : "auto",
    "important"
  );
  btnNext.style.setProperty(
    "opacity",
    currPage === totalPages ? "0.5" : "1",
    "important"
  );
}

btnPre.addEventListener("click", function () {
  if (currPage > 1) {
    currPage--;
    renderListBusstation();
  }
});

btnNext.addEventListener("click", function () {
  if (currPage < totalPages) {
    currPage++;
    renderListBusstation();
  }
});

function showCustomToast(message) {
  let formattedMessage = message.replace(/\n/g, "<br>");
  let toast = Toastify({
    text: `
            <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
                <div style="display: flex; align-items: center;">
                    <img src="../assets/icons/remove_circle.png" width="24" height="24" style="margin-right: 8px;">
                    <strong>Error</strong>
                </div>
                <img id="close-toast" src="../assets/icons/close-toast.png" width="24" height="24" style="cursor: pointer;">
            </div>
            <div style="margin-top: 4px; word-wrap: break-word; white-space: normal;">
                ${formattedMessage}
            </div>
        `,
    duration: 3000,
    gravity: "top",
    position: "left",
    stopOnFocus: true,
    escapeMarkup: false,
    style: {
      background: "#FFE5E8",
      color: "#000",
      padding: "16px",
      borderRadius: "10px",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      width: "300px",
      maxWidth: "300px",
      wordWrap: "break-word",
      whiteSpace: "normal",
    },
  });

  toast.showToast();

  setTimeout(() => {
    let closeBtn = document.getElementById("close-toast");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        toast.hideToast();
      });
    }
  }, 100);
}
