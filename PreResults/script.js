if (!sessionStorage.getItem("isloggedIn") ) {
  window.location.href = "/Login/login.html"
}

history.pushState(null, null, location.href);
window.onpopstate = function () {
    history.go(1);
};


if (!sessionStorage.getItem("examScore")) {
    window.location.href = "/Start/start.html";
}

var score = sessionStorage.getItem("examScore");
var percent = sessionStorage.getItem("examPercent");

console.log("Student Score:", score);
console.log("Student Percentage:", percent);

setTimeout(function() {
    window.location.href = "/Results/index.html";
}, 2000); 

var studentName = sessionStorage.getItem("currentUser");
var stName = document.getElementById("st-name")

stName.innerText = studentName;

