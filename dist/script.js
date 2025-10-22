function isStrongPassword(password) {
    if(password.length < 8) {
        return false;
    }
    if(password.includes("password")) {
        return false;
    }
    for(let i = 0; i < password.length; i++) {
       if(password[i] === password[i].toUpperCase()) {
        return true; //if any characters in password are upperCase, then return true
       }
    }
    return false; //if the loop iterates without returning true, then return false
}
function checkPasswordStrength() {
    let password = document.getElementById("passwordInput").value;

    if (isStrongPassword(password)) {
        alert("Password is strong");
    } else {
        alert("Password is weak");
    }
}
document.getElementById("loginBtn").addEventListener("click", checkPasswordStrength);
