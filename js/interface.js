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

<<<<<<< HEAD
const component = document.querySelector("#component");
=======
const component = document.querySelector(".component");
>>>>>>> 8341a41ecbb105c4db150d923d74ca11477de5e2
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
  window.location.replace("../pages/booking.html");
})