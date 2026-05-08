if (
  sessionStorage.getItem("examStarted") === "true" &&
  sessionStorage.getItem("isloggedIn") === "true" &&
  !sessionStorage.getItem("isSubmitted")
) {
  window.location.replace("/Exam/exam.html");
}


history.pushState(null, null, location.href);
window.onpopstate = function () {
    history.go(1);
};

// if (!sessionStorage.getItem("examScore")) {
//     window.location.href = "/Start/start.html";
// }

var email = document.getElementById("Email")
var isValidEmail = false;
var emailRgx = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
var emailSpan = document.getElementById("email-span")

var login = document.getElementById("loginForm")
var errorSpan = document.getElementById("error")


// password


var password = document.getElementById("password")




// eyeicon

var eyeicon = document.getElementById("eyeicon")

eyeicon.addEventListener("click", function (e) {

    if (password.getAttribute("type") == "password") {
        password.setAttribute("type", "text")
        eyeicon.setAttribute("src", "/Assets/fluent_eye-48-filled.png")
    }
    else if (password.getAttribute("type") == "text") {


        password.setAttribute("type", "password")
        eyeicon.setAttribute("src", "/Assets/fluent_eye-off-20-filled.png")
    }

})


function emailValidation() {

    if (emailRgx.test(email.value) === false) {
        emailSpan.innerText = "Enter Valid Email"
        isValidEmail = false;
    }
    else {
        emailSpan.innerText = ""
        isValidEmail = true;
    }


}


email.addEventListener("input", emailValidation)


login.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!isValidEmail) {
        return;
    }

    loginUser();

});




function loginUser() {
    var emailFound = false;
    var correctPassword = false;
    //console.log('function entered');

    var allUsers = JSON.parse(localStorage.getItem("users")) || [];

    for (var i = 0; i < allUsers.length; i++) {
        if (email.value === allUsers[i].email) {
            emailFound = true;
            if (password.value === allUsers[i].password) {
                correctPassword = true;
                sessionStorage.setItem("currentUser", allUsers[i].name);
                sessionStorage.setItem("isloggedIn", "true")
            }
            break;
        }
    }

    if (!emailFound || !correctPassword) {
        errorSpan.innerText = "Either email or password is incorrect";
        return;
    }

    // SUCCESS
    errorSpan.innerText = "";

    sessionStorage.removeItem("examStarted");
    sessionStorage.removeItem("isSubmitted");
    sessionStorage.removeItem("examScore");
    sessionStorage.removeItem("examPercent");
    sessionStorage.removeItem("correctAnswers");
    sessionStorage.removeItem("answeredQuestions");
    sessionStorage.removeItem("examEndTime");
    sessionStorage.removeItem("randomizedQuestions");
    sessionStorage.removeItem("userAnswers");
    sessionStorage.removeItem("bookmarkedQuestions");
    sessionStorage.removeItem("currentIndex");
    
    window.location.replace("/Start/start.html");
}





window.addEventListener("pageshow", function () {
    login.reset();
});


