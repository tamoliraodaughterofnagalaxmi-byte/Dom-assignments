

let chatInput = document.getElementById("chat-input");
let chatMessages = document.getElementById("chat-messages");


chatInput.addEventListener("keydown", function(e) {
    // c) Inside the listener, check if the pressed key is "Enter"
    if (e.key === "Enter") {
        // Safeguard to prevent adding empty blank items
        if (chatInput.value.trim() !== "") {
            // d) Create a new <li> with the input's value, append it, and clear it
            let newMsg = document.createElement("li");
            newMsg.textContent = chatInput.value;
            chatMessages.appendChild(newMsg);
            
            chatInput.value = ""; // Clear input field
        }
    }
});




let alertBtn = document.getElementById("alert-btn");
let alertMsg = document.getElementById("alert-msg");


let startBtn = document.getElementById("start-btn");
let stopBtn = document.getElementById("stop-btn");
let counterDisplay = document.getElementById("counter-display");


let count = 0;
let timerId = null;


alertBtn.addEventListener("click", function() {
    alertMsg.style.display = "block"; // Make visible
    
    
    setTimeout(function() {
        alertMsg.style.display = "none";
    }, 3000);
});


startBtn.addEventListener("click", function() {
    // Check to prevent multiple parallel intervals if clicked twice
    if (timerId === null) {
        timerId = setInterval(function() {
            count++;
            counterDisplay.textContent = count; // Update display view
        }, 1000);
    }
});


stopBtn.addEventListener("click", function() {
    clearInterval(timerId);
    timerId = null; // Reset variable so it can be restarted later
});



let nameInput = document.getElementById("name-input");
let saveBtn = document.getElementById("save-btn");
let greetingName = document.getElementById("greeting-name");


let savedName = localStorage.getItem("savedName");
if (savedName) {
    greetingName.textContent = savedName; // If exists, update greeting-name span
}

// c) Add a click listener to save-btn
saveBtn.addEventListener("click", function() {
    let enteredName = nameInput.value;
    
    // Save to local storage
    localStorage.setItem("savedName", enteredName);
    
    // Update greeting-name immediately
    greetingName.textContent = enteredName;
});

let delegationList = document.getElementById("delegation-list");

// b) Add a single click event listener to the parent container
delegationList.addEventListener("click", function(e) {
    // c) Check if the actually clicked element (e.target) is an <li> tag
    if (e.target && e.target.tagName === "LI") {
        
        // Toggle a class name (e.g., "completed" or "active") on the clicked item
        e.target.classList.toggle("completed");
        
        // Optional: Console log to verify which item was clicked
        console.log("Toggled status for:", e.target.textContent);
    }
});