let btn1 = document.getElementById("theme-btn")
btn1.addEventListener('click',function(){
    let body =document.querySelector("body")
    body.classList.toggle("dark-mode")
});
let div1 = document.getElementById("hover-box")
div1.addEventListener("mouseenter",function(){
    div1.classList.add("highlight")
    });
div1.addEventListener("mouseleave",function(){
    div1.classList.remove("highlight");
    });
let btn2 = document.getElementById("swap-btn");
let img = document.getElementById("profile-pic");  
btn2.addEventListener('click',function(){
    img.src = "https://www.trickyenough.com/wp-content/uploads/2020/08/development-scaled.jpg";
    img.alt ="New Profile Image";
});
let btn3 = document.getElementById("disable-btn");
btn3.addEventListener("click",function(){
    btn3.disabled = true;
});
let ulItem = document.getElementById("item-list");
let btn4 = document.getElementById("add-item-btn")
btn4.addEventListener("click",function(){
    let item = document.createElement("li")
    item.textContent = "New dynamically added item";
    ulItem.appendChild(item)
})
