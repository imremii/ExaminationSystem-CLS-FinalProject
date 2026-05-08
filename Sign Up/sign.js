var signForm = document.getElementById("sign-form")


// Name Variabkes
var fullName = document.getElementById("FullName")
var nameSpan = document.getElementsByClassName("name-error")[0]
var nameRgx = new RegExp("^[A-Za-z]+(\\s[A-Za-z]+)+$")
var isValidName = false



// Email Variables
var Email = document.getElementById("Email")
var emailSpan = document.getElementsByClassName("email-error")[0]
var isValidEmail = false
var emailRgx = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");




// Password VAriables 
var passwordRegex = new RegExp(
    "^(?=.*[!@#$%^&*()_\\-+=\\[\\]{};:'\",.<>/?\\\\|`~]).{8,}$"
);
var passWord = document.getElementById("password")
var passSpan = document.getElementsByClassName("pass-error")[0]
var eyeIcon = document.getElementById("eye-icon1")
var isValidPassword = false



// Confirm Password
var passwordConfirm = document.getElementById("password-confirm")
var eyeIcon2 = document.getElementById("eye-icon2")
var samePassword = false
var repassSpan = document.getElementsByClassName("repass-error")[0]





// Name Validations
function validateName() {
    if (fullName.value === "") {
        nameSpan.innerText = "Full-Name Is Required"
        isValidName = false

    }
    else if (nameRgx.test(fullName.value) === false) {
        nameSpan.innerText = "Full-Name Is Invalid"
        isValidName = false
    }

    else {
        nameSpan.innerText = ""
        isValidName = true
    }

}

fullName.addEventListener("input", validateName)



//Email Validations 
function validateEmail() {
    if (emailRgx.test(Email.value) === false) {
        emailSpan.innerText = "Enter Valid Email"
        isValidEmail = false;
    }
    else {
        emailSpan.innerText = ""
        isValidEmail = true;
    }
}

Email.addEventListener("input", validateEmail)

// password validations
function validatePassword() {
    if (passwordRegex.test(passWord.value) === false) {
        passSpan.innerText = "Password must be at least 8 characters and contains at least one special character"
        isValidPassword = false
    }
    else {

        passSpan.innerText = ""
        isValidPassword = true
    }

    if (passwordConfirm.value !== "") {

        if (passWord.value !== passwordConfirm.value) {
            samePassword = false;
        }
        else if (passWord.value === passwordConfirm.value) {
            samePassword = true;
        }

    }

    if (passwordConfirm.value !== "") {
        validateConfirm();
    }
}

passWord.addEventListener("input", validatePassword)



// Confirm Validation
function validateConfirm() {

    if (passwordConfirm.value === passWord.value) {
        samePassword = true
        repassSpan.innerText = ""
    }
    else {
        repassSpan.innerText = "Password isn't matched"
        samePassword = false
    }


}

passwordConfirm.addEventListener("input", validateConfirm)

//password confirm  eye icon
eyeIcon2.addEventListener("click", function (e) {

    if (passwordConfirm.getAttribute("type") == "password") {
        passwordConfirm.setAttribute("type", "text")
        eyeIcon2.setAttribute("src", "/Assets/fluent_eye-48-filled.png")
    }
    else if (passwordConfirm.getAttribute("type") == "text") {


        passwordConfirm.setAttribute("type", "password")
        eyeIcon2.setAttribute("src", "/Assets/fluent_eye-off-20-filled.png")
    }

})
//password eye  icon
eyeIcon.addEventListener("click", function (e) {

    if (passWord.getAttribute("type") == "password") {
        passWord.setAttribute("type", "text")
        eyeIcon.setAttribute("src", "/Assets/fluent_eye-48-filled.png")
    }
    else if (passWord.getAttribute("type") == "text") {


        passWord.setAttribute("type", "password")
        eyeIcon.setAttribute("src", "/Assets/fluent_eye-off-20-filled.png")
    }

})




signForm.addEventListener("submit", function (e) {


    e.preventDefault();

    if (!isValidEmail || !isValidName || !isValidPassword || !samePassword) {
        return;
    }

    var stored = storeUser();
    if (stored) {
        location.replace("/Login/login.html");
    }

})


window.addEventListener("load", function () {
    signForm.reset();
});




// Storing the users 
function storeUser() {

    var newUser = {
        name: fullName.value,
        email: Email.value,
        password: passWord.value
    }
    var  isExisted = false
    


    var storedUsers = JSON.parse(localStorage.getItem("users")) || []
    var isFound = false

    for (var i = 0; i < storedUsers.length; i++) {
        if (newUser.email == storedUsers[i].email) {
            isFound = true
            alert("This email is already registred")
            return false;
        }
    }

    if (isFound == false) {
        storedUsers.push(newUser)
        localStorage.setItem("users", JSON.stringify(storedUsers))
        return true;

    }

}


window.addEventListener("pageshow", function () {
    signForm.reset();
});























