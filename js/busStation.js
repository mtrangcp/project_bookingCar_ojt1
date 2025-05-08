const totalItem = document.querySelectorAll(".item");
console.log(totalItem);
totalItem.forEach(item => {
    item.addEventListener("click", function(){
        window.location.href = "../pages/article.html";
    })
})