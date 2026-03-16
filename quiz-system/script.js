let questions = [
  {
    question: "What is 2 + 2?",
    correctAnswer: "4",
    userAnswer: "4"
  },
  {
    question: "What is the capital of Jordan?",
    correctAnswer: "Amman",
    userAnswer: "Amman"
  },
  {
    question: "What is 5 * 3?",
    correctAnswer: "15",
    userAnswer: "12"
  },
  {
    question: "JavaScript is a programming language? ",
    correctAnswer: "yes",
    userAnswer: "yes"
  }
];

function printQuestions() {
  console.log("----- Quiz Questions -----");

  for (let i = 0; i < questions.length; i++) {
    console.log((i + 1) + ". " + questions[i].question);
  }
}

function checkAnswers() {
  let score = 0;

  console.log("----- Quiz Results -----");

  for (let i = 0; i < questions.length; i++) {
    if (
      questions[i].userAnswer.toLowerCase() ===
      questions[i].correctAnswer.toLowerCase()
    ) {
      console.log("Question " + (i + 1) + ": Correct");
      score++;
    } else {
      console.log("Question " + (i + 1) + ": Wrong");
    }
  }

  return score;
}

function printFinalMessage(score) {
  if (score === questions.length) {
    console.log("Excellent! Full score.");
  } else if (score >= 2) {
    console.log("Good job!");
  } else {
    console.log("You need more practice.");
  }
}

function countCorrectAnswersRecursive(index) {
  if (index === questions.length) {
    return 0;
  }

  if (
    questions[index].userAnswer.toLowerCase() ===
    questions[index].correctAnswer.toLowerCase()
  ) {
    return 1 + countCorrectAnswersRecursive(index + 1);
  } else {
    return countCorrectAnswersRecursive(index + 1);
  }
}

printQuestions();

console.log(" ");

let finalScore = checkAnswers();

console.log("Score: " + finalScore + " out of " + questions.length);

printFinalMessage(finalScore);

console.log(
  "Correct answers counted using recursion: " +
  countCorrectAnswersRecursive(0)
);