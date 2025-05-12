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
        bottom[indexForShow].classList.toggle("active");
        cancelPrice[indexForShow].classList.remove("choosing");
        busImage[indexForShow].classList.remove("choosing");
        cancelPeriod[indexForShow].classList.remove("activeForBlockElement");
        img[indexForShow].classList.remove("active");
    })
});

busImage.forEach(bus => {
    bus.addEventListener("click", function(e){
        e.stopPropagation();
        busImage[indexForShow].classList.toggle("choosing");
        cancelPrice[indexForShow].classList.remove("choosing");
        img[indexForShow].classList.toggle("active");
        cancelPeriod[indexForShow].classList.remove("activeForBlockElement");
    })
})

cancelPrice.forEach(price => {
    price.addEventListener("click", function(e){
        e.stopPropagation();
        busImage[indexForShow].classList.remove("choosing");
        cancelPrice[indexForShow].classList.toggle("choosing");
        img[indexForShow].classList.remove("active");
        cancelPeriod[indexForShow].classList.toggle("activeForBlockElement");      
    })
})

