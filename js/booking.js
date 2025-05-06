const bottom = document.querySelectorAll(".bottom");
const img = document.querySelectorAll(".img");
const busAvailable = document.querySelectorAll(".busAvailable");
busAvailable.forEach(item => {
    item.addEventListener("click", function(){    
        bottom[item.getAttribute("data-id")].style.display = "flex";
        img[item.getAttribute("data-id")].style.display = "flex";
    })
})
