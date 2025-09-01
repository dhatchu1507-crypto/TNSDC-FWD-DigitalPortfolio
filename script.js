const quizData = [

  {

    question: "🌍 What does HTML stand for?",

    answers: ["Hyper Text Markup Language", "High Text Modern Language", "Hyper Transfer Machine Language"],

    correct: 0

  },

  {

    question: "🎨 Which language is used for styling web pages?",

    answers: ["HTML", "CSS", "Python"],

    correct: 1

  },

  {

    question: "⚡ Which is used to add interactivity?",

    answers: ["C++", "JavaScript", "SQL"],

    correct: 1

  }

];

let currentQ = 0;

let score = 0;

const questionEl = document.getElementById("question");

const answersEl = document.getElementById("answers");

const scoreEl = document.getElementById("score");

const nextBtn = document.getElementById("nextBtn");

function loadQuiz() {

  let q = quizData[currentQ];

  questionEl.textContent = q.question;

  answersEl.innerHTML = "";

  q.answers.forEach((ans, i) => {

    let btn = document.createElement("button");

    btn.textContent = ans;

    btn.onclick = () => checkAnswer(i);

    answersEl.appendChild(btn);

  });

}

function checkAnswer(i) {

  if (i === quizData[currentQ].correct) {

    score++;

  }

  currentQ++;

  if (currentQ < quizData.length) {

    loadQuiz();

  } else {

    questionEl.textContent = "🎉 Quiz Finished!";

    answersEl.innerHTML = "";

    nextBtn.style.display = "none";

    scoreEl.textContent = `Your Score: ${score}/${quizData.length} 🏆`;

  }

}

nextBtn.onclick = () => {

  currentQ++;

  if (currentQ < quizData.length) {

    loadQuiz();

  }

};

loadQuiz();