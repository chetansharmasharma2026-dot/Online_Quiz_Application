// Quiz questions and correct answers are stored in an array of objects.
const quizQuestions = [
  {
    question: "1. Which language is used to structure a web page?",
    options: ["CSS", "HTML", "JavaScript", "Python"],
    answer: "HTML"
  },
  {
    question: "2. Which language is used to style a web page?",
    options: ["HTML", "C++", "CSS", "Java"],
    answer: "CSS"
  },
  {
    question: "3. Which language makes a web page interactive?",
    options: ["JavaScript", "HTML", "SQL", "C"],
    answer: "JavaScript"
  },
  {
    question: "4. Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<p>"],
    answer: "<a>"
  },
  {
    question: "5. Which symbol is used for an ID selector in CSS?",
    options: [".", "*", "#", "&"],
    answer: "#"
  }
];

const questionsContainer = document.getElementById("questions");
const quizForm = document.getElementById("quiz-form");
const resultSection = document.getElementById("result");
const scoreText = document.getElementById("score-text");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const submitButton = document.getElementById("submit-btn");

// Display all questions and their four options.
function displayQuestions() {
  questionsContainer.innerHTML = "";

  quizQuestions.forEach((item, index) => {
    const questionCard = document.createElement("div");
    questionCard.className = "question-card";

    const heading = document.createElement("h3");
    heading.textContent = item.question;
    questionCard.appendChild(heading);

    item.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      label.className = "option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `question${index}`;
      radio.value = option;
      radio.id = `question${index}-option${optionIndex}`;

      const optionText = document.createElement("span");
      optionText.textContent = option;

      label.appendChild(radio);
      label.appendChild(optionText);
      questionCard.appendChild(label);
    });

    questionsContainer.appendChild(questionCard);
  });
}

// Check selected answers and calculate the final score.
quizForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let score = 0;
  let unanswered = 0;

  quizQuestions.forEach((item, index) => {
    const selectedOption = document.querySelector(
      `input[name="question${index}"]:checked`
    );

    if (!selectedOption) {
      unanswered++;
    } else if (selectedOption.value === item.answer) {
      score++;
    }
  });

  if (unanswered > 0) {
    alert(`Please answer all questions. You still have ${unanswered} unanswered question(s).`);
    return;
  }

  scoreText.textContent = `Your Score: ${score} / ${quizQuestions.length}`;

  if (score === quizQuestions.length) {
    resultMessage.textContent = "Excellent! You answered every question correctly.";
  } else if (score >= 3) {
    resultMessage.textContent = "Good job! Keep practising to improve your score.";
  } else {
    resultMessage.textContent = "Keep learning and try the quiz again!";
  }

  resultSection.classList.remove("hidden");
  submitButton.disabled = true;
  submitButton.textContent = "Quiz Submitted";
  resultSection.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Restart the quiz so the student can attempt it again.
restartButton.addEventListener("click", function () {
  quizForm.reset();
  resultSection.classList.add("hidden");
  submitButton.disabled = false;
  submitButton.textContent = "Submit Quiz";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

displayQuestions();
