let currentQuestionIndex = 0;
let questions = [];
let userAnswers = [];

export function initQuiz(qs) {
  questions = qs;
  currentQuestionIndex = 0;
  userAnswers = new Array(questions.length).fill(null);
  showQuestion();
}

function showQuestion() {
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const nextBtn = document.getElementById("next-btn");
  const prevBtn = document.getElementById("prev-btn");

  const q = questions[currentQuestionIndex];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const li = document.createElement("li");
    li.textContent = option;
    li.style.pointerEvents = "auto";

    // Marcar resposta selecionada
    if (userAnswers[currentQuestionIndex] === option) {
      li.style.backgroundColor = "#4caf50"; // verde
    }

    li.addEventListener("click", () => selectOption(option));
    optionsEl.appendChild(li);
  });

  prevBtn.style.display = currentQuestionIndex === 0 ? "none" : "inline-block";
  nextBtn.textContent = currentQuestionIndex === questions.length - 1 ? "Finalizar" : "Próxima";
}

function selectOption(selected) {
  userAnswers[currentQuestionIndex] = selected;
  showQuestion(); // atualiza cores
}

export function nextQuestion() {
    if (!userAnswers[currentQuestionIndex]) {
        alert("Por favor, selecione uma opção antes de continuar!");
        return;
    }

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    showResult();
  }
}

export function prevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
}

function showResult() {
  let score = 0;
  questions.forEach((q, i) => {
    if (userAnswers[i] === q.answer) score++;
  });

  document.getElementById("quiz-container").classList.add("hidden");
  document.getElementById("result-container").classList.remove("hidden");
  document.getElementById("score").textContent = `Você acertou ${score} de ${questions.length} perguntas (${Math.round((score / questions.length) * 100)}%)`;
}

export function restartQuiz() {
  document.getElementById("quiz-container").classList.remove("hidden");
  document.getElementById("result-container").classList.add("hidden");
  initQuiz(questions);
}