const totalItem = document.querySelectorAll(".item-1");
console.log(totalItem);
totalItem.forEach(item => {
    item.addEventListener("click", function(){
        window.location.href = "../pages/article.html";
    })
})