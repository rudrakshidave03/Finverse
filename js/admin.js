// ================================
// FINVERSE ADMIN JS (MongoDB API)
// ================================

let questions = [];
let editingId = null;

// DOM
const missionFilter = document.getElementById("missionFilter");
const levelFilter = document.getElementById("levelFilter");
const quizList = document.getElementById("quizList");
const questionCount = document.getElementById("questionCount");

const statTotal = document.getElementById("statTotal");
const statMissions = document.getElementById("statMissions");
const statLevels = document.getElementById("statLevels");

const form = document.getElementById("quizForm");
const toast = document.getElementById("toast");

// ================================
// UTIL
// ================================
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

function unique(arr) {
  return [...new Set(arr)];
}

// ================================
// API CALLS
// ================================
async function fetchQuestions() {
  const res = await fetch("http://localhost:5000/api/questions");
  questions = await res.json();
  renderList();
}

async function saveQuestion(data) {
  const res = await fetch("http://localhost:5000/api/questions", {
    method: editingId ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const msg = await res.json();
  showToast(msg.message || "Saved!");
  fetchQuestions();
}

async function deleteQuestionAPI(id) {
  const res = await fetch(`http://localhost:5000/api/questions/${id}`, {
    method: "DELETE",
  });
  const msg = await res.json();
  showToast(msg.message || "Deleted!");
  fetchQuestions();
}

// ================================
// FILTER LOGIC
// ================================
function getFilteredQuestions() {
  const mission = missionFilter.value;
  const level = levelFilter.value;

  return questions.filter(q => {
    return (
      (!mission || q.mission === mission) &&
      (!level || q.level === level)
    );
  });
}

// ================================
// RENDER LIST
// ================================
function renderList() {
  const filtered = getFilteredQuestions();

  quizList.innerHTML = "";

  if (filtered.length === 0) {
    quizList.innerHTML = `<p class="empty-msg">No questions found for selected filters.</p>`;
  }

  filtered.forEach(q => {
    const div = document.createElement("div");
    div.className = "quiz-card";

    div.innerHTML = `
      <div class="quiz-top">
        <strong>${q.mission} - ${q.level}</strong>
        <div class="actions">
          <button onclick="editQuestion('${q.id}')">Edit</button>
          <button onclick="deleteQuestion('${q.id}')">Delete</button>
        </div>
      </div>
      <p>${q.question}</p>
      <ul>
        ${q.options.map((opt, i) =>
          `<li ${i === q.answer ? "class='correct'" : ""}>${opt}</li>`
        ).join("")}
      </ul>
    `;

    quizList.appendChild(div);
  });

  questionCount.textContent = `${filtered.length} items`;
  updateStats();
}

// ================================
// STATS
// ================================
function updateStats() {
  statTotal.textContent = questions.length;
  statMissions.textContent = unique(questions.map(q => q.mission)).length;
  statLevels.textContent = unique(questions.map(q => q.level)).length;
}

// ================================
// ADD / EDIT QUESTION
// ================================
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const mission = document.getElementById("missionInput").value;
  const level = document.getElementById("levelInput").value;
  const questionText = document.getElementById("questionInput").value.trim();

  const options = [...document.querySelectorAll(".option-input")]
    .map(i => i.value.trim())
    .filter(v => v !== "");

  const answer = parseInt(document.getElementById("answerIndexInput").value);
  const points = parseInt(document.getElementById("pointsInput").value);
  const explanation = document.getElementById("explanationInput").value.trim();

  if (!mission || !level || !questionText || options.length < 2) {
    showToast("Fill all required fields!");
    return;
  }

  if (answer >= options.length) {
    showToast("Invalid correct answer index!");
    return;
  }

  const data = {
    id: editingId || Date.now().toString(),
    mission,
    level,
    question: questionText,
    options,
    answer,
    points,
    explanation
  };

  saveQuestion(data);
  editingId = null;
  form.reset();
});

// ================================
// EDIT FUNCTION
// ================================
window.editQuestion = function(id) {
  const q = questions.find(q => q.id === id);
  if (!q) return;

  editingId = id;

  document.getElementById("missionInput").value = q.mission;
  document.getElementById("levelInput").value = q.level;
  document.getElementById("questionInput").value = q.question;

  const optionInputs = document.querySelectorAll(".option-input");
  optionInputs.forEach((input, i) => {
    input.value = q.options[i] || "";
  });

  document.getElementById("answerIndexInput").value = q.answer;
  document.getElementById("pointsInput").value = q.points;
  document.getElementById("explanationInput").value = q.explanation || "";

  showToast("Editing question...");
};

// ================================
// DELETE
// ================================
window.deleteQuestion = function(id) {
  if (!confirm("Delete this question?")) return;
  deleteQuestionAPI(id);
};

// ================================
// RESET BUTTON
// ================================
document.getElementById("resetBtn").addEventListener("click", () => {
  editingId = null;
  form.reset();
  showToast("Form reset!");
});

// ================================
// FILTER EVENTS
// ================================
missionFilter.addEventListener("change", renderList);
levelFilter.addEventListener("change", renderList);

// ================================
// REFRESH BUTTON
// ================================
document.getElementById("refreshBtn").addEventListener("click", () => {
  fetchQuestions();
  showToast("Refreshed!");
});

// ================================
// INIT
// ================================
fetchQuestions();
