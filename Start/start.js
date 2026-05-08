// prevent go to exam before login
if (sessionStorage.getItem("examStarted") == "true") {
    window.location.href = "/Exam/exam.html"
}

var start = document.getElementById("exam-link")


start.addEventListener("click", function () {
    sessionStorage.setItem("examStarted", "true")
    window.location.href = "/Exam/exam.html"
})

