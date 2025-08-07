"use strict";

const questions = [
  {
    question: "Azərbaycanın paytaxtı hansıdır?",
    answers: [
      { answer: "Bakı", is_correct: true },
      {
        answer: "Gəncə",
        is_correct: false,
      },
      {
        answer: "Sumqayıt",
        is_correct: false,
      },
      {
        answer: "Naxçıvan",
        is_correct: false,
      },
    ],
  },
  {
    question: "Azərbaycanın rəsmi dili hansıdır?",
    answers: [
      { answer: "Rus dili", is_correct: false },
      {
        answer: "Azərbaycan dili",
        is_correct: true,
      },
      {
        answer: "İngilis dili",
        is_correct: false,
      },
      {
        answer: "Türk dili",
        is_correct: false,
      },
    ],
  },
  {
    question: "Azərbaycan hansı qitədə yerləşir?",
    answers: [
      { answer: "Avstraliya", is_correct: false },
      {
        answer: "Avropa",
        is_correct: false,
      },
      {
        answer: "Asiya",
        is_correct: true,
      },
      {
        answer: "Afrika",
        is_correct: false,
      },
    ],
  },
  {
    question: "Dünyanın ən böyük okeanı hansıdır?",
    answers: [
      { answer: "Atlantik okeanı", is_correct: false },
      { answer: "Hind okeanı", is_correct: false },
      { answer: "Sakit okean", is_correct: true },
      { answer: "Şimal Buzlu okeanı", is_correct: false },
    ],
  },
  {
    question: "Fransa bayrağının rəngləri hansılardır?",
    answers: [
      { answer: "Qırmızı, sarı, yaşıl", is_correct: false },
      { answer: "Göy, ağ, qırmızı", is_correct: true },
      { answer: "Ağ, qara, mavi", is_correct: false },
      { answer: "Qırmızı, qara, ağ", is_correct: false },
    ],
  },
  {
    question: "Eyni anda həm Asiyada, həm Avropada yerləşən ölkə hansıdır?",
    answers: [
      { answer: "Gürcüstan", is_correct: false },
      { answer: "Türkiyə", is_correct: true },
      { answer: "Qazaxıstan", is_correct: false },
      { answer: "Rusiya", is_correct: false },
    ],
  },
  {
    question: "İnsan bədənində neçə sümük var?",
    answers: [
      { answer: "206", is_correct: true },
      { answer: "201", is_correct: false },
      { answer: "210", is_correct: false },
      { answer: "180", is_correct: false },
    ],
  },
  {
    question: "Eynşteynin məşhur düsturu hansıdır?",
    answers: [
      { answer: "a² + b² = c²", is_correct: false },
      { answer: "F = m × a", is_correct: false },
      { answer: "E = mc²", is_correct: true },
      { answer: "V = IR", is_correct: false },
    ],
  },
  {
    question: "Pisa qülləsi hansı şəhərdə yerləşir?",
    answers: [
      { answer: "Paris", is_correct: false },
      { answer: "Roma", is_correct: false },
      { answer: "Pisa", is_correct: true },
      { answer: "Venesiya", is_correct: false },
    ],
  },
  {
    question: "Nobel mükafatları hansı ölkədə təqdim olunur?",
    answers: [
      { answer: "Norveç", is_correct: false },
      { answer: "İsveç", is_correct: true },
      { answer: "Danimarka", is_correct: false },
      { answer: "Finlandiya", is_correct: false },
    ],
  },
  {
    question: "Yer kürəsinin ən yaxın ulduzu hansıdır?",
    answers: [
      { answer: "Ay", is_correct: false },
      { answer: "Mars", is_correct: false },
      { answer: "Proxima Centauri", is_correct: true },
      { answer: "Jupiter", is_correct: false },
    ],
  },
  {
    question: "İngiltərənin milli valyutası hansıdır?",
    answers: [
      { answer: "Dollar", is_correct: false },
      { answer: "Avro", is_correct: false },
      { answer: "Funt sterlinq", is_correct: true },
      { answer: "Frank", is_correct: false },
    ],
  },
  {
    question: "HTML dilində link yaratmaq üçün hansı teq istifadə olunur?",
    answers: [
      { answer: "<link>", is_correct: false },
      { answer: "<a>", is_correct: true },
      { answer: "<href>", is_correct: false },
      { answer: "<url>", is_correct: false },
    ],
  },
  {
    question: "Milyon sayısı neçə sıfırdan ibarətdir?",
    answers: [
      { answer: "5", is_correct: false },
      { answer: "6", is_correct: true },
      { answer: "7", is_correct: false },
      { answer: "8", is_correct: false },
    ],
  },
  {
    question: "Yerin ən dərin nöqtəsi hansıdır?",
    answers: [
      { answer: "Atlantik dənizi", is_correct: false },
      { answer: "Marianna çökəyi", is_correct: true },
      { answer: "Hind okeanı", is_correct: false },
      { answer: "Everest dağı", is_correct: false },
    ],
  },
];

const letters = ["A", "B", "C", "D"];

const question = document.querySelector(".question");
const answers = document.querySelector(".answers");
const statTitle = document.querySelector(".statTitle");
const questionCount = document.querySelector(".questionCount");
const finalTitle = document.querySelector(".finalTitle");
const restart = document.querySelector(".restart");
const fivty = document.querySelector(".fivty");

let suspense = new Audio("../assets/audio/suspense.mp3");
let letsPlay = new Audio("../assets/audio/letsPlay.mp3");
let correctAnswer = new Audio("../assets/audio/correctAnswer.mp3");
let wrongAnswer = new Audio("../assets/audio/wrongAnswer.mp3");
let millionaire = new Audio("../assets/audio/millionaire.mp3");

let score = 0;
let count = 0;
let helpArray = [];

function start() {
  answers.innerHTML = "";
  question.innerHTML = questions[count].question;
  questions[count].answers.forEach((answer, index, arr) => {
    answers.innerHTML += `<div class="answer" id="${index}" onclick="checkAnswer(${answer.is_correct}, ${index})"><span class="letter">${letters[index]}: </span>${answer.answer}</div>`;
  });
  helpArray = questions[count].answers;
  count++;
}

if (window.location.pathname === "/pages/game.html") {
  window.onload = function () {
    shuffleArr(questions);
    letsPlay.play();
    start();
    suspense.play();
  };
}

function shuffleArr(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function checkAnswer(is_correct, index) {
  suspense.pause();

  const selectedAnswer = document.getElementById(index);

  selectedAnswer.style.backgroundColor = "#ff9900";
  selectedAnswer.style.color = "black";

  document.querySelectorAll(".answer").forEach((btn) => {
    btn.style.pointerEvents = "none";
  });

  setTimeout(() => {
    selectedAnswer.style.backgroundColor = "#ff9900";

    if (is_correct) {
      correctAnswer.play();

      selectedAnswer.style.backgroundColor = "#388e3c";

      if (score < 50) {
        score += 10;
      } else if (score <550) {
        score += 100;
      } else {
        score += 1000;
      }

      writeStat(score, count);

      setTimeout(() => {
        if (count < questions.length) {
          suspense.play();
          start();
        } else {
          endGame(score, count);
        }
      }, 2000);
    } else {
      wrongAnswer.play();

      selectedAnswer.style.backgroundColor = "#d32f2f";

      setTimeout(() => {
        endGame(score, count);
      }, 2000);
    }
  }, 3000);
}

function writeStat(score, count) {
  count>15 ? count=15 : count++;

  statTitle.innerHTML = ``;
  questionCount.innerHTML = ``;
  statTitle.innerHTML = `Xalınız: ${score}`;
  questionCount.innerHTML = `Sual Nömrəsi: ${count++}`;
  count--;
}

function endGame(score, count) {
  answers.innerHTML = "";
  question.innerHTML = "";

  if (score === 5550) {
    millionaire.play();
    statTitle.innerHTML = "Təbriklər, siz milyonçu çousunun qalibi oldunuz!";
    restart.style.display = "block";
  } else {
    statTitle.innerHTML = `Təəssüf, siz ${score} xall ilə oyunu bitirdiniz!`;
    restart.style.display = "block";
  }
}

restart.addEventListener("click", () => {
  window.location.reload();
});

fivty.addEventListener("click", getHelp);

function getHelp(helpArray) {
  console.log(questions[count].answers, "ans");
}
