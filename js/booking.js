const bottom = document.querySelectorAll(".bottom");
const img = document.querySelectorAll(".img");
const busAvailable = document.querySelectorAll(".busAvailable");
const busImage = document.querySelectorAll(".imageOfBus");
const cancelPrice = document.querySelectorAll(".cancelPrice");
const cancelPeriod = document.querySelectorAll(".cancel");
let indexForShow = 0;

busAvailable.forEach(item => {
    item.addEventListener("click", function(){
        indexForShow = item.getAttribute("data-id");
        bottom[indexForShow].style.display = "flex";
    })
});

busImage.forEach(bus => {
    bus.addEventListener("click", function(){
        busImage[indexForShow].classList.add("choosing");
        cancelPrice[indexForShow].classList.remove("choosing");
        img[indexForShow].style.display = "flex";
        cancelPeriod[indexForShow].style.display = "none";
    })
})

cancelPrice.forEach(price => {
    price.addEventListener("click", function(){
        busImage[indexForShow].classList.remove("choosing");
        cancelPrice[indexForShow].classList.add("choosing");
        img[indexForShow].style.display = "none";
        cancelPeriod[indexForShow].style.display = "block";        
    })
})

