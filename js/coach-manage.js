let trademarkArray = JSON.parse(localStorage.getItem("trademarkArray")) || [];

let btnAddTrademark = document.querySelector("#btn-create-trademark");
let nameInput = document.querySelector("#add-name-trademark");
let addressInput = document.querySelector("#add-address-trademark");
let describeInput = document.querySelector("#add-describe-trademark");
let imgInput = document.querySelector("#add-img-trademark");
let imgPreview = document.querySelector("#imgPreviewtrademark");
const uploadArea = document.querySelector(".upload-area");

let nameError = document.querySelector("#error-name-trademark");
let addressError = document.querySelector("#error-address-trademark");
let describeError = document.querySelector("#error-describe-trademark");
let imgError = document.querySelector("#error-img-trademark");

// Phân trang
let btnPerPages = document.querySelector("#listBtnPage");
let btnPre = document.querySelector("#btnPre");
let btnNext = document.querySelector("#btnNext");

let currPage = 1;
let totalPerPage = 5;
let totalRecord = trademarkArray.length;
let totalPages = Math.ceil(totalRecord / totalPerPage);

let qtyStart = document.querySelector("#qtyStart");
let qtyEnd = document.querySelector("#qtyEnd");
let qtyTotal = document.querySelector("#qtyTotal");

let currId = null;

// search, sort
let searchTradeMark = document.querySelector("#searchTradeMark");
let nameSortSelect = document.querySelector("#nameSortSelect");
let addressSortSelect = document.querySelector("#addressSortSelect");
let resultSortArr = trademarkArray;

const MAX_FILE_SIZE = 500 * 1024; // 500KB
const STORAGE_LIMIT_MB = 4.5; // Giới hạn an toàn 4.5MB

// (MB)
function checkLocalStorageSize() {
  let totalSize = 0;
  for (let key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      totalSize +=
        ((localStorage[key].length + key.length) * 2) / (1024 * 1024);
    }
  }
  return totalSize;
}

renderListTrademark(trademarkArray);

searchTradeMark.addEventListener("input", function () {
  applyFilterAndSort();
});

nameSortSelect.addEventListener("change", function () {
  applyFilterAndSort();
});

addressSortSelect.addEventListener("change", function () {
  applyFilterAndSort();
});

function applyFilterAndSort() {
  const keyword = searchTradeMark.value.trim().toLowerCase();
  const nameSort = nameSortSelect.value;
  const addressSort = addressSortSelect.value;

  resultSortArr = trademarkArray.filter((item) =>
    item.name.toLowerCase().includes(keyword)
  );

  if (nameSort !== "all") {
    resultSortArr.sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      return nameSort === "asc"
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });
  } else if (addressSort !== "all") {
    resultSortArr.sort((a, b) => {
      const addressA = a.address.toLowerCase();
      const addressB = b.address.toLowerCase();
      return addressSort === "asc"
        ? addressA.localeCompare(addressB)
        : addressB.localeCompare(addressA);
    });
  }

  currPage = 1;
  totalRecord = resultSortArr.length;
  totalPages = Math.ceil(totalRecord / totalPerPage);
  renderListTrademark(resultSortArr);
}

const modalCreate = document.querySelector("#createTrademark");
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
    if (file.size > MAX_FILE_SIZE) {
      imgError.style.display = "block";
      imgError.textContent = "Hình ảnh vượt quá 500KB!";
      imgInput.value = "";
      imgPreview.src = "";
      imgPreview.style.display = "none";
      return;
    }
    imgError.style.display = "none";
    const reader = new FileReader();
    reader.onload = function (e) {
      imgPreview.src = e.target.result;
      imgPreview.style.display = "block";
    };
    reader.readAsDataURL(file);
  } else {
    imgError.style.display = "block";
    imgError.textContent = "Hình ảnh không được để trống!";
    imgPreview.src = "";
    imgPreview.style.display = "none";
  }
});

btnAddTrademark.addEventListener("click", function () {
  nameError.textContent = "Tên không được để trống!";
  addressError.textContent = "Địa chỉ không được để trống!";
  describeError.textContent = "Mô tả không được để trống!";
  if (nameInput.value.trim()) {
    trademarkArray = JSON.parse(localStorage.getItem("trademarkArray")) || [];
    nameArr = trademarkArray.map((item) => item.name);
    let check = false;
    nameArr.forEach((element) => {
      if (element === nameInput.value.trim()) {
        check = true;
      }
    });
    if (!check) {
      if (addressInput.value.trim()) {
        if (describeInput.value.trim()) {
          if (imgInput.files.length > 0) {
            const file = imgInput.files[0];
            if (file.size > MAX_FILE_SIZE) {
              showCustomToast("Hình ảnh vượt quá 500KB!");
              return;
            }
            const reader = new FileReader();
            reader.onload = function (e) {
              const maxId = trademarkArray.length
                ? Math.max(...trademarkArray.map((item) => item.id || 0))
                : 0;
              let newObj = {
                id: maxId + 1,
                name: nameInput.value.trim(),
                address: addressInput.value.trim(),
                description: describeInput.value.trim(),
                image: e.target.result,
              };
              // Kiểm tra dung lượng trước khi thêm
              const tempArray = [...trademarkArray, newObj];
              const dataString = JSON.stringify(tempArray);
              const dataSizeMB = (dataString.length * 2) / (1024 * 1024);
              const currentSizeMB = checkLocalStorageSize();
              if (currentSizeMB + dataSizeMB > STORAGE_LIMIT_MB) {
                showCustomToast(
                  "Dung lượng localStorage không đủ để thêm nhà xe mới! Vui lòng xóa bớt dữ liệu."
                );
                return;
              }
              trademarkArray.push(newObj);
              try {
                localStorage.setItem("trademarkArray", dataString);
                totalRecord = trademarkArray.length;
                let reversedArr = [...trademarkArray].reverse();
                renderListTrademark(reversedArr);
                document.querySelector("#btn-close").click();
                showSuccessToast("Thêm thành công!");
              } catch (e) {
                showCustomToast("Lỗi lưu trữ: Dung lượng vượt quá giới hạn!");
                console.error(e);
              }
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
      showCustomToast("Tên không được trùng!");
    }
  } else {
    showCustomToast("Tên không được để trống!");
  }
});

function renderListTrademark(array) {
  let listTrademark = document.querySelector("#listData");
  listTrademark.innerHTML = "";

  const start = (currPage - 1) * totalPerPage;
  const end = totalPerPage * currPage;
  const result = array.slice(start, end);

  qtyStart.textContent = trademarkArray.length === 0 ? 0 : start + 1;
  qtyEnd.textContent = Math.min(end, totalRecord);
  qtyTotal.textContent = totalRecord;

  listTrademark.innerHTML = result
    .map((item, index) => {
      return `
            <tr>
                <th scope="row">${
                  (currPage - 1) * totalPerPage + index + 1
                }</th>
                <td>
                  <img class="img-table" src="${item.image}" alt="nhaxe" />
                </td>
                <td class="name-coach">${item.name}</td>
                <td class="description">${item.address}</td>
                <td class="description">${item.description}</td>
                <td class="action">
                  <i style="margin-right: 10px"
                     class="fa-solid fa-pen-to-square"
                     data-bs-toggle="modal"
                     data-bs-target="#editTrademark"
                     onclick="openModalUpdate(${index}, ${item.id})"></i>
                  <i class="fa-solid fa-trash"
                     data-bs-toggle="modal"
                     data-bs-target="#delTrademark"
                     onclick="openModalDel(${index}, ${item.id})"></i>
                </td>
            </tr>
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
    btnElement.classList.add("btnPerPage");
    btnElement.textContent = i;

    if (currPage === i) {
      btnElement.classList.add("btn-active");
    }

    btnElement.addEventListener("click", function () {
      currPage = i;
      renderListTrademark(trademarkArray);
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
    renderListTrademark(trademarkArray);
  }
});

btnNext.addEventListener("click", function () {
  if (currPage < totalPages) {
    currPage++;
    renderListTrademark(trademarkArray);
  }
});

// Chỉnh sửa
function openModalUpdate(index, id) {
  currId = id;
  let btnUpdate = document.querySelector("#btn-edit-trademark");
  let nameUpdate = document.querySelector("#nameUpdate");
  let addressUpdate = document.querySelector("#addressUpdate");
  let descriptionUpdate = document.querySelector("#descriptionUpdate");
  let imgUpdate = document.querySelector("#imgUpdate");

  let nameErrorUpdate = document.querySelector("#error-name-Update");
  let addressErrorUpdate = document.querySelector("#error-address-Update");
  let descriptionErrorUpdate = document.querySelector("#error-describe-Update");
  let imgErrorUpdate = document.querySelector("#error-img-Update");

  trademarkArray = JSON.parse(localStorage.getItem("trademarkArray")) || [];

  const trademark = trademarkArray.find((item) => item.id === id);
  nameUpdate.value = trademark.name;
  addressUpdate.value = trademark.address;
  descriptionUpdate.value = trademark.description;

  const imgPreviewUpdate = document.querySelector("#imgPreviewUpdate");
  if (trademark.image && trademark.image.startsWith("data:image/")) {
    imgPreviewUpdate.src = trademark.image;
    imgPreviewUpdate.style.display = "block";
  } else {
    imgPreviewUpdate.src = "";
    imgPreviewUpdate.style.display = "none";
  }

  imgUpdate.value = "";
  nameErrorUpdate.style.display = "none";
  addressErrorUpdate.style.display = "none";
  descriptionErrorUpdate.style.display = "none";
  imgErrorUpdate.style.display = "none";

  // Xóa sự kiện cũ để tránh trùng lặp
  const newBtnUpdate = btnUpdate.cloneNode(true);
  btnUpdate.parentNode.replaceChild(newBtnUpdate, btnUpdate);
  btnUpdate = newBtnUpdate;

  addressUpdate.addEventListener("input", function () {
    addressUpdate.value.trim()
      ? (addressErrorUpdate.style.display = "none")
      : (addressErrorUpdate.style.display = "block");
  });

  nameUpdate.addEventListener("input", function () {
    nameUpdate.value.trim()
      ? (nameErrorUpdate.style.display = "none")
      : (nameErrorUpdate.style.display = "block");
  });

  descriptionUpdate.addEventListener("input", function () {
    descriptionUpdate.value.trim()
      ? (descriptionErrorUpdate.style.display = "none")
      : (descriptionErrorUpdate.style.display = "block");
  });

  btnUpdate.addEventListener("click", function () {
    if (nameUpdate.value.trim()) {
      if (addressUpdate.value.trim()) {
        if (descriptionUpdate.value.trim()) {
          let newObj = {
            id: trademark.id,
            name: nameUpdate.value.trim(),
            address: addressUpdate.value.trim(),
            description: descriptionUpdate.value.trim(),
            image: trademark.image, // Giữ hình cũ
          };
          if (imgUpdate.files.length > 0) {
            const file = imgUpdate.files[0];
            if (file.size > MAX_FILE_SIZE) {
              showCustomToast("Hình ảnh vượt quá 500KB!");
              return;
            }
            const reader = new FileReader();
            reader.onload = function (e) {
              newObj.image = e.target.result;
              const updateIndex = trademarkArray.findIndex(
                (item) => item.id === currId
              );
              if (updateIndex === -1) {
                showCustomToast("Không tìm thấy nhà xe để cập nhật!");
                return;
              }
              trademarkArray[updateIndex] = newObj;
              if (saveToLocalStorage(trademarkArray)) {
                totalRecord = trademarkArray.length;
                renderListTrademark(trademarkArray);
                document.querySelector("#btn-close-edit").click();
                showSuccessToast("Sửa thành công!");
              }
            };
            reader.readAsDataURL(file);
          } else {
            const updateIndex = trademarkArray.findIndex(
              (item) => item.id === currId
            );
            if (updateIndex === -1) {
              showCustomToast("Không tìm thấy nhà xe để cập nhật!");
              return;
            }
            trademarkArray[updateIndex] = newObj;
            if (saveToLocalStorage(trademarkArray)) {
              totalRecord = trademarkArray.length;
              renderListTrademark(trademarkArray);
              document.querySelector("#btn-close-edit").click();
              showSuccessToast("Sửa thành công!");
            }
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
}

// Xóa
function openModalDel(index, id) {
  currId = id;
  let questionConfirm = document.querySelector("#questionConfirm");

  let trademark = trademarkArray.find((item) => item.id === id);
  if (!trademark) {
    showCustomToast("Không tìm thấy nhà xe!");
    return;
  }
  questionConfirm.textContent = `Are you sure delete ${trademark.name}?`;
}

const btnConfirmDelete = document.querySelector("#btnConfirmDelete");
btnConfirmDelete.addEventListener("click", function () {
  if (currId !== null) {
    const deleteIndex = trademarkArray.findIndex((item) => item.id === currId);
    if (deleteIndex === -1) {
      showCustomToast("Không tìm thấy nhà xe để xóa!");
      return;
    }
    trademarkArray.splice(deleteIndex, 1);
    if (saveToLocalStorage(trademarkArray)) {
      totalRecord = trademarkArray.length;
      renderListTrademark(trademarkArray);
      document.querySelector("#btnCloseModalDel").click();
      showSuccessToast("Xóa thành công!");
      currId = null;
    }
  }
});

const imgUpdate = document.querySelector("#imgUpdate");
imgUpdate.addEventListener("change", function () {
  const imgPreviewUpdate = document.querySelector("#imgPreviewUpdate");
  const imgErrorUpdate = document.querySelector("#error-img-Update");

  if (imgUpdate.files.length > 0) {
    const file = imgUpdate.files[0];
    if (file.size > MAX_FILE_SIZE) {
      imgErrorUpdate.style.display = "block";
      imgErrorUpdate.textContent = "Hình ảnh vượt quá 500KB!";
      imgUpdate.value = "";
      imgPreviewUpdate.src = "";
      imgPreviewUpdate.style.display = "none";
      return;
    }
    imgErrorUpdate.style.display = "none";
    const reader = new FileReader();
    reader.onload = function (e) {
      imgPreviewUpdate.src = e.target.result;
      imgPreviewUpdate.style.display = "block";
    };
    reader.readAsDataURL(file);
  } else {
    imgErrorUpdate.style.display = "block";
    imgErrorUpdate.textContent = "Hình ảnh không được để trống!";
  }
});

function saveToLocalStorage(data) {
  const dataString = JSON.stringify(data);
  const dataSizeMB = (dataString.length * 2) / (1024 * 1024); // Ước tính MB
  const currentSizeMB = checkLocalStorageSize();
  if (currentSizeMB + dataSizeMB > STORAGE_LIMIT_MB) {
    showCustomToast(
      "Dung lượng localStorage không đủ! Vui lòng xóa bớt dữ liệu."
    );
    return false;
  }
  try {
    localStorage.setItem("trademarkArray", dataString);
    return true;
  } catch (e) {
    showCustomToast("Lỗi lưu trữ: Dung lượng vượt quá giới hạn!");
    console.error(e);
    return false;
  }
}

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

function showSuccessToast(message) {
  const toastContent = document.createElement("div");
  toastContent.innerHTML = `
          <div style="display: flex; align-items: center; margin-top: 10px;">
            <img src="../assets/icons/check_circle.png" width="24" height="24" style="margin-right: 8px;">
            <span>${message}</span>
          </div>
        `;

  Toastify({
    node: toastContent,
    duration: 3000,
    close: true,
    gravity: "top",
    position: "left",
    backgroundColor: "#E5FFF0",
    style: {
      fontSize: "14px",
      fontWeight: "400",
      color: "#000",
      textAlign: "center",
      lineHeight: "100%",
      borderRadius: "10px",
      padding: "16px 16px 18px 16px",
    },
  }).showToast();
}
