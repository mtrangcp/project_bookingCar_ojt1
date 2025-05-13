const backListButton = document.querySelector("#backListButton");
const continueListButton = document.querySelector("#continueListButton");
const busListContinueButton = document.querySelector("#busListContinueButton");
const busListBackButton = document.querySelector("#busListBackButton");
const track = document.querySelector(".limitation");
const busListTrack = document.querySelector(".busListLimitation");
const busStationContinueButton = document.querySelector(
  "#busStationContinueButton"
);
const busStationBackButton = document.querySelector("#busStationBackButton");
const busStationTrack = document.querySelector(".busStationLimitation");

const backListButton2 = document.querySelector("#backListButton2");
const continueListButton2 = document.querySelector("#continueListButton2");
const busListContinueButton2 = document.querySelector(
  "#busListContinueButton2"
);
const busListBackButton2 = document.querySelector("#busListBackButton2");
const busStationContinueButton2 = document.querySelector(
  "#busStationContinueButton2"
);
const busStationBackButton2 = document.querySelector("#busStationBackButton2");

const bookingWeb = document.querySelector("#specialOne");

const component = document.querySelector("#component");
const background = document.querySelector(".overlay");
const menu = document.querySelector(".menu");
let currentPosition = 0;


backListButton.addEventListener("click", function () {
  currentPosition -= 290;
  track.style.transition = "transform 0.45s linear";
  track.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    track.appendChild(track.children[0]);
    track.style.transition = "none";
    track.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

continueListButton.addEventListener("click", function () {
  currentPosition += 290;
  track.style.transition = "transform 0.45s linear";
  track.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    track.insertBefore(track.lastElementChild, track.firstElementChild);
    track.style.transition = "none";
    track.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

busListBackButton.addEventListener("click", function () {
  currentPosition -= 290;
  busListTrack.style.transition = "transform 0.45s linear";
  busListTrack.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    busListTrack.appendChild(busListTrack.children[0]);
    busListTrack.style.transition = "none";
    busListTrack.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

busListContinueButton.addEventListener("click", function () {
  currentPosition += 290;
  busListTrack.style.transition = "transform 0.45s linear";
  busListTrack.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    busListTrack.insertBefore(
      busListTrack.lastElementChild,
      busListTrack.firstElementChild
    );
    busListTrack.style.transition = "none";
    busListTrack.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

busStationBackButton.addEventListener("click", function () {
  currentPosition -= 290;
  busStationTrack.style.transition = "transform 0.45s linear";
  busStationTrack.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    busStationTrack.appendChild(busStationTrack.children[0]);
    busStationTrack.style.transition = "none";
    busStationTrack.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

busStationContinueButton.addEventListener("click", function () {
  currentPosition += 290;
  busStationTrack.style.transition = "transform 0.45s linear";
  busStationTrack.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    busStationTrack.insertBefore(
      busStationTrack.lastElementChild,
      busStationTrack.firstElementChild
    );
    busStationTrack.style.transition = "none";
    busStationTrack.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

backListButton2.addEventListener("click", function () {
  currentPosition -= 290;
  track.style.transition = "transform 0.45s linear";
  track.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    track.appendChild(track.children[0]);
    track.style.transition = "none";
    track.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

continueListButton2.addEventListener("click", function () {
  currentPosition += 290;
  track.style.transition = "transform 0.45s linear";
  track.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    track.insertBefore(track.lastElementChild, track.firstElementChild);
    track.style.transition = "none";
    track.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

busListBackButton2.addEventListener("click", function () {
  currentPosition -= 290;
  busListTrack.style.transition = "transform 0.45s linear";
  busListTrack.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    busListTrack.appendChild(busListTrack.children[0]);
    busListTrack.style.transition = "none";
    busListTrack.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

busListContinueButton2.addEventListener("click", function () {
  currentPosition += 290;
  busListTrack.style.transition = "transform 0.45s linear";
  busListTrack.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    busListTrack.insertBefore(
      busListTrack.lastElementChild,
      busListTrack.firstElementChild
    );
    busListTrack.style.transition = "none";
    busListTrack.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

busStationBackButton2.addEventListener("click", function () {
  currentPosition -= 290;
  busStationTrack.style.transition = "transform 0.45s linear";
  busStationTrack.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    busStationTrack.appendChild(busStationTrack.children[0]);
    busStationTrack.style.transition = "none";
    busStationTrack.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

busStationContinueButton2.addEventListener("click", function () {
  currentPosition += 290;
  busStationTrack.style.transition = "transform 0.45s linear";
  busStationTrack.style.transform = `translate(${currentPosition}px, 0px)`;
  setTimeout(() => {
    busStationTrack.insertBefore(
      busStationTrack.lastElementChild,
      busStationTrack.firstElementChild
    );
    busStationTrack.style.transition = "none";
    busStationTrack.style.transform = "translateX(0px)";
    currentPosition = 0;
  }, 435);
});

component.addEventListener("click", function () {
  background.style.display = "block";
  menu.style.display = "flex";
});
background.addEventListener("click", function(){
  menu.style.display = "none";
  background.style.display = "none";
})

bookingWeb.addEventListener("click", function(){
  if(sessionStorage.getItem("start") == null || sessionStorage.getItem("end") == null){
    window.location.href = "../pages/interface.html"
  }else{
    window.location.replace("../pages/booking.html");
  }
})
document.getElementById('logout-link').addEventListener('click', (event) => {
    event.preventDefault(); // Ngăn chặn hành vi mặc định của liên kết

    Swal.fire({
        title: 'Bạn có chắc chắn muốn đăng xuất?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Đăng xuất',
        cancelButtonText: 'Hủy'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('currentUser'); // Xóa thông tin đăng nhập

            Swal.fire({
                title: 'Đã đăng xuất!',
                text: 'Bạn sẽ được chuyển đến trang đăng nhập.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });

            setTimeout(() => {
                window.location.replace('../pages/login.html'); 
            }, 2000);
        }
    });
});
document.querySelector('.avatar').addEventListener('click', () => {
    const dropdown = document.querySelector('.dropdown');
    dropdown.classList.toggle('active'); 
});

document.addEventListener('click', (event) => {
    const avatar = document.querySelector('.avatar');
    const dropdown = document.querySelector('.dropdown');

    if (!avatar.contains(event.target) && !dropdown.contains(event.target)) {
        dropdown.classList.remove('active'); 
    }
});

const departure = document.querySelector("#start");
const destination = document.querySelector("#end");
const departureList = document.querySelectorAll("#city");

departure.addEventListener("click", function(){
  departure.style.display = "none";
  departureList[0].style.display = "block";
});
destination.addEventListener("click", function(){
  destination.style.display = "none";
  departureList[1].style.display = "block";
});
function getSelectedStart(){
  departure.style.display = "block";
  departure.textContent = `${departureList[0].value}`;
  departureList[0].style.display = "none";
  sessionStorage.setItem("start", departureList[0].value);
}

function getSelectedEnd(){
  destination.style.display = "block";
  destination.textContent = `${departureList[1].value}`;
  departureList[1].style.display = "none";
  sessionStorage.setItem("end", departureList[1].value);
}