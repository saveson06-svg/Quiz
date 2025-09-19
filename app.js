let questions = JSON.parse(localStorage.getItem("questions")) || [];
let current = 0;
let score = 0;
let timer;
let timeLeft = 600; // 10 minutes

function startExam() {
  const name = document.getElementById("studentName").value;
  if (!name) return alert("Enter your name!");

  if (questions.length === 0) return alert("No questions available. Please ask admin to add.");

  document.getElementById("welcome").innerText = "Welcome " + name;
  document.querySelector("input").style.display = "none";
  document.querySelector("button").style.display = "none";
  document.getElementById("examArea").style.display = "block";

  showQuestion();
  startTimer();
}

function showQuestion() {
  if (current >= questions.length) return endExam();
  const q = questions[current];
  let html = `<h3>${q.question}</h3>`;
  html += `
    <label><input type="radio" name="answer" value="A"> ${q.options[0]}</label><br>
    <label><input type="radio" name="answer" value="B"> ${q.options[1]}</label><br>
    <label><input type="radio" name="answer" value="C"> ${q.options[2]}</label><br>
    <label><input type="radio" name="answer" value="D"> ${q.options[3]}</label><br>
  `;
  document.getElementById("questionBox").innerHTML = html;
}

function nextQuestion() {
  const ans = document.querySelector("input[name='answer']:checked");
  if (ans && ans.value === questions[current].answer) score++;
  current++;
  showQuestion();
}

function endExam() {
  document.getElementById("examArea").style.display = "none";
  document.getElementById("result").style.display = "block";
  document.getElementById("result").innerHTML = `<h2>Exam Finished!</h2><p>Your Score: ${score}/${questions.length}</p>`;
  clearInterval(timer);
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("time").innerText = formatTime(timeLeft);
    if (timeLeft <= 0) endExam();
  }, 1000);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? "0" + s : s}`;
}