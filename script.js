let username = document.getElementById("username");
let password = document.getElementById("pass");
let loginBtn = document.getElementById("loginBtn");

// CREATE MESSAGE ELEMENTS UNDER INPUTS
let userMsg = document.createElement("p");
let passMsg = document.createElement("p");
let loginMsg = document.createElement("p");

userMsg.style.color = "red";
passMsg.style.color = "red";
loginMsg.style.fontWeight = "bold";

username.insertAdjacentElement("afterend", userMsg);
password.insertAdjacentElement("afterend", passMsg);
loginBtn.insertAdjacentElement("afterend", loginMsg);

// -------------------------
// USERNAME LIVE VALIDATION (letters only, max 15 chars)
// -------------------------
username.addEventListener("input", function() {
    // Remove non-alphabet characters
    username.value = username.value.replace(/[^a-zA-Z]/g, '');
    
    // Limit to 15 characters
    if(username.value.length > 15){
        username.value = username.value.slice(0,20);
    }

    // Clear message while typing
    userMsg.textContent = "";
    loginMsg.textContent = "";
});

// -------------------------
// PASSWORD LIVE VALIDATION (numbers only, max 6 digits)
// -------------------------


    password.addEventListener("input", function() {

    let passVal = password.value;

    if(!/^\d*$/.test(passVal)){
        passMsg.textContent = "Password must be only six digit numbers";
    }
    else{
        passMsg.textContent = "";
    }

});

// -------------------------
// LOGIN BUTTON CLICK
// -------------------------
loginBtn.addEventListener("click", function() {
    let userVal = username.value;
    let passVal = password.value;

    let valid = true;

    // Username checks
    if(userVal === ""){
        userMsg.textContent = "Username is required";
        valid = false;
    } else if(!/^[A-Z][a-zA-Z]{0,14}$/.test(userVal)){
        userMsg.textContent = "First letter must be capital, only alphabets";
        valid = false;
    } else {
        userMsg.textContent = "";
    }

    // Password checks
    if(passVal === ""){
        passMsg.textContent = "Password is required";
        valid = false;
    } else if(!/^\d{6}$/.test(passVal)){
        passMsg.textContent = "Password must be 6 digits numbers only";
        valid = false;
    } else {
        passMsg.textContent = "";
    }

    if(valid){ alert("Login Successfully"); }
    }
);
