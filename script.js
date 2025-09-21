const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Markup Language", correct: false },
      { text: "Hyper Text Machine Language", correct: false }
    ]
  },
  {
    question: "Which is the latest version of HTML?",
    answers: [
      { text: "HTML3", correct: false },
      { text: "HTML5", correct: true },
      { text: "XHTML", correct: false },
      { text: "HTML4", correct: false }
    ]
  },
  {
    question: "Which tag is used to create a hyperlink?",
    answers: [
      { text: "<link>", correct: false },
      { text: "<a>", correct: true },
      { text: "<href>", correct: false },
      { text: "<hyper>", correct: false }
    ]
  },
  {
    question: "CSS stands for?",
    answers: [
      { text: "Creative Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style Sheets", correct: false },
      { text: "Colorful Style Sheets", correct: false }
    ]
  },
  {
    question: "Which property is used to change the background color in CSS?",
    answers: [
      { text: "bgcolor", correct: false },
      { text: "background-color", correct: true },
      { text: "color-background", correct: false },
      { text: "bg-color", correct: false }
    ]
  },
  {
    question: "Which JavaScript keyword is modern & preferred for variables?",
    answers: [
      { text: "var", correct: false },
      { text: "let / const", correct: true },
      { text: "int", correct: false },
      { text: "declare", correct: false }
    ]
  },
  {
    question: "Which company originally developed JavaScript?",
    answers: [
      { text: "Microsoft", correct: false },
      { text: "Oracle", correct: false },
      { text: "Netscape", correct: true },
      { text: "Google", correct: false }
    ]
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    answers: [
      { text: "//", correct: true },
      { text: "#", correct: false },
      { text: "/* */", correct: false },
      { text: "<!-- -->", correct: false }
    ]
  }
];

/* DOM Elements */
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const highScoreElement = document.getElementById("high-score");
const progress = document.getElementById("progress");

/* Sounds */
const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");

/* Variables */
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 10;
let timer;

/* Start Quiz */
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
  showHighScore();
}

/* Show Question */
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    if (answer.correct) button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });

  startTimer();
  updateProgress();
}

/* Reset State */
function resetState() {
  clearInterval(timer);
  timeLeft = 10;
  timerElement.innerHTML = `⏳ Time left: ${timeLeft}s`;
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

/* Timer */
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerElement.innerHTML = `⏳ Time left: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextButton.style.display = "block";
      Array.from(answerButtons.children).forEach(button => button.disabled = true);
    }
  }, 1000);
}

/* Select Answer */
function selectAnswer(e) {
  clearInterval(timer);
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
    launchConfetti();

    // ✅ Play correct sound
    correctSound.pause();
    correctSound.currentTime = 0;
    correctSound.play();
  } else {
    selectedBtn.classList.add("wrong");

    // ❌ Play wrong sound
    wrongSound.pause();
    wrongSound.currentTime = 0;
    wrongSound.play();
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") button.classList.add("correct");
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

/* Show Score */
function showScore() {
  resetState();
  questionElement.innerHTML = `🎉 You scored ${score} out of ${questions.length}!`;
  scoreElement.innerHTML = `Your Score: ${score}`;
  
  let highScore = localStorage.getItem("highScore") || 0;
  if (score > highScore) {
    localStorage.setItem("highScore", score);
    highScore = score;
  }
  highScoreElement.innerHTML = `🏆 High Score: ${highScore}`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

/* Show High Score */
function showHighScore() {
  let highScore = localStorage.getItem("highScore") || 0;
  highScoreElement.innerHTML = `🏆 High Score: ${highScore}`;
}

/* Handle Next Button */
function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

/* Update Progress Bar */
function updateProgress() {
  let progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
  progress.style.width = progressPercent + "%";
}

/* 🎊 Confetti Effect */
function launchConfetti() {
  const duration = 1 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    const colors = ['#bb0000', '#ffffff', '#3333ff', '#ffcc00'];
    for (let i = 0; i < 5; i++) {
      const confetti = document.createElement("div");
      confetti.style.position = "fixed";
      confetti.style.top = Math.random() * window.innerHeight + "px";
      confetti.style.left = Math.random() * window.innerWidth + "px";
      confetti.style.width = "10px";
      confetti.style.height = "10px";
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.borderRadius = "50%";
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 1000);
    }
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

startQuiz();
            