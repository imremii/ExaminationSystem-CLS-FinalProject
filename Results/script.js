if (!sessionStorage.getItem("isloggedIn") ) {
  window.location.href = "/Login/login.html"
}

history.pushState(null, null, location.href);
window.onpopstate = function () {
    history.go(1);
};


if (!sessionStorage.getItem("examScore")) {
    window.location.href = "/Login/login.html";
}

// print the result 
var score = sessionStorage.getItem("examScore");
var percent = sessionStorage.getItem("examPercent");
var correctAnswers = sessionStorage.getItem("correctAnswers")

var total = document.getElementById("total")
var Percentage = document.getElementById("Percentage")
var correct = document.getElementById("correct")
correct.innerText = correctAnswers
total.innerText = score
Percentage.innerText = percent + "%"


//print student name 
var studentName = sessionStorage.getItem("currentUser");
var stName = document.getElementById("st-name")
stName.innerText = studentName







// changing the badge 
var badge = document.getElementsByClassName("badge")[0];
var badgeText = document.getElementById("badge-text");
var badgeImg = document.getElementById("badge-img")

function showPassed() {
    badge.classList.remove("failed");
    badge.classList.add("passed");
    badgeImg.setAttribute("src", "Checked mark.png")
    badgeText.textContent = "Exam Passed";
}

function showFailed() {
    badge.classList.remove("passed");
    badge.classList.add("failed");
    badgeImg.setAttribute("src", "/Assets/failed icon.png")
    badgeText.textContent = "Exam Failed";
}


if (percent >= 50) {
    showPassed()

}
else {
    showFailed()

}



var btn = document.querySelector("button")
btn.addEventListener("click", function () {
    sessionStorage.setItem("isloggedIn","false")
    sessionStorage.setItem("examStarted","false")
    sessionStorage.setItem("isSubmitted","false")
    sessionStorage.removeItem("examScore")
    sessionStorage.removeItem("examPercent")
    sessionStorage.removeItem("currentUser")
    sessionStorage.removeItem("userAnswers");
    sessionStorage.removeItem("bookmarkedQuestions");
    sessionStorage.removeItem("currentIndex");
    sessionStorage.removeItem("randomizedQuestions");
    sessionStorage.removeItem("examEndTime");
    sessionStorage.removeItem("correctAnswers");
    window.location.href = "/Login/login.html"

})