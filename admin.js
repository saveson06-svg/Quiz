function addQuestion() {
  let questions = JSON.parse(localStorage.getItem("questions")) || [];
  const q = {
    question: document.getElementById("qText").value,
    options: [
      document.getElementById("optA").value,
      document.getElementById("optB").value,
      document.getElementById("optC").value,
      document.getElementById("optD").value
    ],
    answer: document.getElementById("correct").value
  };
  questions.push(q);
  localStorage.setItem("questions", JSON.stringify(questions));
  alert("Question Added!");
}

function clearQuestions() {
  localStorage.removeItem("questions");
  alert("All questions cleared!");
}