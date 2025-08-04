//Array.from(document.querySelectorAll("form .auth-pass-inputgroup")).forEach(function (s) {
//    Array.from(s.querySelectorAll(".password-addon")).forEach(
//        function (t) {
//            t.addEventListener("click",
//                function (t) {
//                    var e = s.querySelector(".password-input");
//                    "password" === e.type ? e.type = "text" : e.type = "password"
//                })
//        })
//});


var password = document.getElementById("NewPassword"),
    confirm_password = document.getElementById("NewConfirmPassword"),
    current_password = document.getElementById("CurrentPassword"),
    specialCharMessage = document.getElementById('pass-specialChar'),
    passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!#@$*])[A-Za-z\d!@#$*]{8,16}$/;

specialCharMessage.innerHTML = 'A least one <b>Special Character</b> (!, #, $, *, @) Only';

//function validatePassword()
//{ password.value != confirm_password.value ? confirm_password.setCustomValidity("Passwords Don't Match") : confirm_password.setCustomValidity("") }

function validatePassword() {
    // Clear previous custom validity messages
    password.setCustomValidity("");
    confirm_password.setCustomValidity("");
    current_password.setCustomValidity("");

    // Check if the passwords are empty
    if (current_password.value === '') {
        current_password.setCustomValidity("Enter Current Password");
        current_password.reportValidity();
        return false;

    } else if (password.value === '') {
        password.setCustomValidity("Enter New Password");
        password.reportValidity();
        return false;

    } else if (!passwordPattern.test(password.value)) {
        password.setCustomValidity("Please match the required format.");
        password.reportValidity();
        return false;

    } else if (confirm_password.value === '') {
        confirm_password.setCustomValidity("Enter Confirm New Password");
        confirm_password.reportValidity();
        return false;
    } else if (!passwordPattern.test(confirm_password.value)) {
        confirm_password.setCustomValidity("Please match the required format.");
        confirm_password.reportValidity();
        return false;
    }
    // Check if the passwords match
    if (password.value !== confirm_password.value) {
        confirm_password.setCustomValidity("Passwords don't match");
        confirm_password.reportValidity();
        return false;

    }

    // If all validations pass, return true
    return true;
}


password.onchange = validatePassword;


var myInput = document.getElementById("NewPassword"),
    letter = document.getElementById("pass-lower"),
    capital = document.getElementById("pass-upper"),
    number = document.getElementById("pass-number"),
    length = document.getElementById("pass-length");
specialChar = document.getElementById("pass-specialChar");

myInput.onfocus = function () {
    document.getElementById("password-contain").style.display = "block";
};

myInput.onblur = function () {
    document.getElementById("password-contain").style.display = "none";
};

myInput.onkeyup = function () {
    // Check for lowercase letters
    if (myInput.value.match(/[a-z]/g)) {
        letter.classList.remove("invalid");
        letter.classList.add("valid");
    } else {
        letter.classList.remove("valid");
        letter.classList.add("invalid");
    }

    // Check for uppercase letters
    if (myInput.value.match(/[A-Z]/g)) {
        capital.classList.remove("invalid");
        capital.classList.add("valid");
    } else {
        capital.classList.remove("valid");
        capital.classList.add("invalid");
    }

    // Check for numbers
    if (myInput.value.match(/[0-9]/g)) {
        number.classList.remove("invalid");
        number.classList.add("valid");
    } else {
        number.classList.remove("valid");
        number.classList.add("invalid");
    }

    // Check for special characters (!, #, $, *,@)
    if (myInput.value.match(/[!#$*@]/g)) {
        specialChar.classList.remove("invalid");
        specialChar.classList.add("valid");
    } else {
        specialChar.classList.remove("valid");
        specialChar.classList.add("invalid");
    }

    // Check for length (minimum 8 characters)
    if (myInput.value.length >= 8) {
        length.classList.remove("invalid");
        length.classList.add("valid");
    } else {
        length.classList.remove("valid");
        length.classList.add("invalid");
    }
};
