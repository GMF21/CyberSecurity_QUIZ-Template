import { loadQuestions } from "./api.js";
import { initQuiz, nextQuestion, prevQuestion, restartQuiz } from "./quiz.js";

document.getElementById("next-btn").addEventListener("click", nextQuestion);
document.getElementById("prev-btn").addEventListener("click", prevQuestion);
document.getElementById("restart-btn").addEventListener("click", restartQuiz);

async function start() {
  const questions = await loadQuestions();
  initQuiz(questions);
}

start();