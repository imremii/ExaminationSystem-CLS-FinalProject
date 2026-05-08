if (!sessionStorage.getItem("isloggedIn") ) {
  window.location.href = "/Login/login.html"
}

if (sessionStorage.getItem("isSubmitted")) {
    window.location.href = "/Results/index.html";
}

//prevents the back 
history.pushState(null, null, location.href);
window.onpopstate = function () {
  history.go(1);
};

// //to check the exam has started
// if (!sessionStorage.getItem("examStarted")) {
//   sessionStorage.setItem("examStarted", "true");
// }

// Timer
if (!sessionStorage.getItem("examEndTime")) {
  const now = Date.now();
  const duration = (30 * 60 + 59) * 1000; 
  sessionStorage.setItem("examEndTime", now + duration);
}

function getRemainingSeconds() {
  const endTime = Number(sessionStorage.getItem("examEndTime"));
  return Math.floor((endTime - Date.now()) / 1000);
}

var hoursEl = document.getElementById("hours");
var minutesEl = document.getElementById("minutes");
var secondsEl = document.getElementById("seconds");

var timer = setInterval(function () {
  var totalSeconds = getRemainingSeconds();

  if (totalSeconds <= 0) {
    clearInterval(timer);
    alert("Time is up !!!");
    autoSubmit();
    return;
  }

  var hours = Math.floor(totalSeconds / 3600);
  var minutes = Math.floor((totalSeconds % 3600) / 60);
  var seconds = totalSeconds % 60;

  hoursEl.style.setProperty("--value", hours);
  minutesEl.style.setProperty("--value", minutes);
  secondsEl.style.setProperty("--value", seconds);
}, 1000);


// DOM elements
var questionText = document.querySelector(".q-head p");
var choiceLabels = document.querySelectorAll(".choice span");
var choiceInputs = document.querySelectorAll(".choice input");
var tabs = document.querySelectorAll(".pagination-exam .tap");
var qNumEl = document.querySelector(".q-num p");
var progressTextEl = document.querySelector(".progress-text p");
var bookmarkIcon = document.querySelector(".bookmark-icon");
var bookmarkOff = document.querySelector(".bookmark-off");
var bookmarkOn = document.querySelector(".bookmark-on");
var bookmarkSlots = document.querySelectorAll(".bookmark-exam .tap2");
var prevBtn = document.querySelector(".prev");
var nextBtn = document.querySelector(".next");
var submitBtn = document.querySelector(".submit");
var preDiv = document.querySelector(".prev");
var nxtDiv = document.querySelector(".next");


// Questions
var questions = [
  ["What will be the output of print(typeof(NaN))?", "Number", "String", "NaN", "Object", 0],
  ["Which method converts JSON to JS object?", "JSON.parse()", "JSON.stringify()", "JSON.objectify()", "JSON.toJS()", 0],
  ["What does '===' do?", "Assigns value", "Compares type & value", "Compares only value", "None", 1],
  ["Which is JS framework?", "Django", "Python", "React", "Laravel", 2],
  ["How to declare a variable?", "variable x;", "x var;", "declare x;", "var x;", 3],
  ["What is closure?", "Function inside function", "Variable", "Object", "Array", 0],
  ["Which is loop in JS?", "if", "for", "switch", "try", 1],
  ["What is undefined?", "Null", "Zero", "No value assigned", "NaN", 2],
  ["Which is correct way to write JS?", "echo()", "print()", "console.log()", "write()", 2],
  ["What is NaN?", "String", "Null", "Number", "Not a Number", 3]
];

// Shuffle questions only first time user opens exam
function shuffle(array) {
  var arr = array.slice();
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

var randomizedQuestions;
if (sessionStorage.getItem("randomizedQuestions")) {
  randomizedQuestions = JSON.parse(sessionStorage.getItem("randomizedQuestions"));
} else {
  randomizedQuestions = shuffle(questions);
  sessionStorage.setItem("randomizedQuestions", JSON.stringify(randomizedQuestions));
}

var userAnswers = sessionStorage.getItem("userAnswers") ? JSON.parse(sessionStorage.getItem("userAnswers")) : Array(randomizedQuestions.length).fill(null);
var bookmarkedQuestions = sessionStorage.getItem("bookmarkedQuestions") ? JSON.parse(sessionStorage.getItem("bookmarkedQuestions")) : {};
var currentIndex = sessionStorage.getItem("currentIndex") ? Number(sessionStorage.getItem("currentIndex")) : 0;

function saveState() {
  sessionStorage.setItem("userAnswers", JSON.stringify(userAnswers));
  sessionStorage.setItem("bookmarkedQuestions", JSON.stringify(bookmarkedQuestions));
  sessionStorage.setItem("currentIndex", currentIndex);
}

function autoSubmit() {
  var answeredQuestions = 0;
  var score = 0;
  var correct = 0;
  for (var i = 0; i < randomizedQuestions.length; i++) {
    var correctIndex = randomizedQuestions[i][5];
    if (userAnswers[i] === correctIndex) {
      score += 2;
      correct += 1;
    }
    if (userAnswers[i] != null) {
      answeredQuestions += 1;
    }
  }

  var percentage = Math.round(((score / 2) / 10) * 100);
  sessionStorage.setItem("examPercent", percentage);
  sessionStorage.setItem("examScore", score);
  sessionStorage.setItem("correctAnswers", correct);
  sessionStorage.setItem("answeredQuestions", answeredQuestions);
  sessionStorage.setItem("isSubmitted" ,"true");

  sessionStorage.removeItem("userAnswers");
  sessionStorage.removeItem("bookmarkedQuestions");
  sessionStorage.removeItem("currentIndex");
  sessionStorage.removeItem("randomizedQuestions");
  sessionStorage.removeItem("examEndTime");
  sessionStorage.removeItem("examStarted");

  window.location.href = "/Time-Out/index.html";
}

function updateQNumAndProgress() {
  qNumEl.textContent = "Question " + (currentIndex + 1) + " of " + randomizedQuestions.length;
  var answeredCount = 0;
  for (var i = 0; i < userAnswers.length; i++) {
    if (userAnswers[i] !== null) answeredCount++;
  }
  progressTextEl.textContent = "Progress: " + answeredCount + " / " + randomizedQuestions.length;
}

function updatePagination() {
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("active");
    if (userAnswers[i] !== null && i !== currentIndex) {
      tabs[i].classList.add("answered");
    } else {
      tabs[i].classList.remove("answered");
    }
    if (i === currentIndex) {
      tabs[i].classList.add("active");
    }
  }
}

function updateBookmarkIcon() {
  if (bookmarkedQuestions[currentIndex]) {
    bookmarkOff.classList.add("hiddenn");
    bookmarkOn.classList.remove("hiddenn");
  } else {
    bookmarkOn.classList.add("hiddenn");
    bookmarkOff.classList.remove("hiddenn");
  }
}

function updateBookmarks() {
  for (var i = 0; i < bookmarkSlots.length; i++) {
    bookmarkSlots[i].textContent = "";
    bookmarkSlots[i].style.display = "none";
    bookmarkSlots[i].onclick = null;
  }

  var i = 0;
  for (var qIndex in bookmarkedQuestions) {
    if (i >= bookmarkSlots.length) break;
    bookmarkSlots[i].textContent = Number(qIndex) + 1;
    bookmarkSlots[i].style.display = "block";
    (function (q) {
      bookmarkSlots[i].onclick = function () {
        showQuestion(Number(q));
      };
    })(qIndex);
    i++;
  }
}

function updateButtons() {
  if (currentIndex === 0) {
    prevBtn.disabled = true;
    preDiv.classList.add("disabled");
  } else {
    prevBtn.disabled = false;
    preDiv.classList.remove("disabled");
  }

  if (currentIndex === randomizedQuestions.length - 1) {
    nextBtn.disabled = true;
    nxtDiv.classList.add("disabled");
  } else {
    nextBtn.disabled = false;
    nxtDiv.classList.remove("disabled");
  }
}

function showQuestion(index) {
  var q = randomizedQuestions[index];
  questionText.textContent = q[0];
  for (var i = 0; i < 4; i++) {
    choiceLabels[i].textContent = q[i + 1];
    choiceInputs[i].checked = (userAnswers[index] === i);
  }
  currentIndex = index;
  updatePagination();
  updateBookmarkIcon();
  updateQNumAndProgress();
  updateButtons();
  saveState();
}

showQuestion(currentIndex);
updateBookmarks();
updateBookmarkIcon();

for (var i = 0; i < choiceInputs.length; i++) {
  choiceInputs[i].addEventListener("change", function () {
    var checkedIndex = Array.prototype.indexOf.call(choiceInputs, this);
    userAnswers[currentIndex] = checkedIndex;
    updateQNumAndProgress();
    updatePagination();
    saveState();
  });
}

for (var i = 0; i < tabs.length; i++) {
  (function (i) {
    tabs[i].addEventListener("click", function () {
      showQuestion(i);
    });
  })(i);
}

bookmarkIcon.addEventListener("click", function () {
  if (bookmarkedQuestions[currentIndex]) {
    delete bookmarkedQuestions[currentIndex];
  } else {
    bookmarkedQuestions[currentIndex] = true;
  }
  updateBookmarkIcon();
  updateBookmarks();
  saveState();
});

prevBtn.addEventListener("click", function () {
  if (currentIndex > 0) {
    showQuestion(currentIndex - 1);
  }
});

nextBtn.addEventListener("click", function () {
  if (currentIndex < randomizedQuestions.length - 1) {
    showQuestion(currentIndex + 1);
  }
});

submitBtn.addEventListener("click", function () {
  var score = 0;
  var correct = 0;
  for (var i = 0; i < randomizedQuestions.length; i++) {
    var correctIndex = randomizedQuestions[i][5];
    if (userAnswers[i] === correctIndex) {
      score += 2;
      correct += 1;
    }
  }

  var percentage = Math.round(((score / 2) / 10) * 100);
  sessionStorage.setItem("examPercent", percentage);
  sessionStorage.setItem("examScore", score);
  sessionStorage.setItem("correctAnswers", correct);
  sessionStorage.setItem("isSubmitted" ,"true");

  sessionStorage.removeItem("userAnswers");
  sessionStorage.removeItem("bookmarkedQuestions");
  sessionStorage.removeItem("currentIndex");
  sessionStorage.removeItem("randomizedQuestions");
  sessionStorage.removeItem("examEndTime");
  sessionStorage.removeItem("examStarted");

  window.location.href = "/PreResults/index.html";
});
