const currentBusStation = JSON.parse(localStorage.getItem("currentBusStation"));
const busImg = document.querySelector(".station");
const bannerBackground = document.querySelector(".banner");
const allBusStationName = document.querySelectorAll(".busStationName");
bannerBackground.style.backgroundImage = `url('${currentBusStation.busUrl}')`
busImg.src = currentBusStation.busUrl;
allBusStationName.forEach(item => {
    item.textContent = `${currentBusStation.busName}`;
})
window.addEventListener('beforeunload', function (e) {
  localStorage.removeItem("currentBusStation");
});

