history.pushState(null, null, location.href);
window.onpopstate = function () {
    history.go(1);
};

if (!sessionStorage.getItem("isloggedIn") ) {
  window.location.href = "/Login/login.html"
}


if (!sessionStorage.getItem("examScore")) {
    window.location.href = "/Start/start.html";
}



//answeredQuestions 
var answered = sessionStorage.getItem("answeredQuestions")
document.getElementById("answered-question").innerText = answered

//Unanswered-question"
document.getElementById("Unanswered-question").innerText = 10 - answered


var btn = document.querySelector("button")
btn.addEventListener("click", function () {
    window.location.href = "/Results/index.html"
})



var studentName = sessionStorage.getItem("currentUser");
var stName = document.getElementById("st-name")
stName.innerText = studentName