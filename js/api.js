export async function loadQuestions() {
  const response = await fetch("questions/questions.json");
  const data = await response.json();
  return data;
}