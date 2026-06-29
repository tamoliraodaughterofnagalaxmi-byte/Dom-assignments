let userForm = document.getElementById("user-form")
let displayName = document.getElementById("display-name");
let usernameInput = document.getElementById("username-input");
userForm.addEventListener("submit",function(e){
  e.preventDefault()
  let enteredName = usernameInput.value;
  displayName.textContent = enteredName;
});
let buttons = document.querySelectorAll(".delete-btn");
buttons.forEach(function(b){
     b.addEventListener("click",function(e){
    let parent = e.target.parentElement; //to find the parent element
    parent.remove();
});
});
let div = document.getElementById("container-box")
console.log(div.children.length)
let btn = document.getElementById("color-parent-btn");
btn.addEventListener("click",function(e){
    let parent = e.target.parentElement
    parent.style.backgroundColor = "blue";
})