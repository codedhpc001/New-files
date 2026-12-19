const pageNames = {
  dashboard: "Dashboard", practice: "Practice questions", mock: "Mock examination",
  subjects: "My subjects", progress: "My progress", premium: "Premium", settings: "Settings"
};

const navButtons = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page-section");
const breadcrumbPage = document.getElementById("breadcrumbPage");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function showPage(page) {
  if (!pageNames[page]) return;
  pages.forEach(section => section.classList.toggle("active", section.id === `${page}Page`));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  breadcrumbPage.textContent = pageNames[page];
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("mobileOverlay").classList.remove("show");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
navButtons.forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));

const subjectSelect = document.getElementById("subjectSelect");
document.querySelectorAll("[data-subject]").forEach(button => {
  button.addEventListener("click", () => {
    subjectSelect.value = button.dataset.subject;
    showPage("practice");
    document.getElementById("questionPanel").classList.add("hidden");
  });
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("hpc-jambtutor-theme", theme);
  document.getElementById("themeToggle").textContent = theme === "dark" ? "☀" : "☾";
}
const savedTheme = localStorage.getItem("hpc-jambtutor-theme") || "light";
setTheme(savedTheme);
document.getElementById("themeToggle").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
document.querySelectorAll("[data-theme-choice]").forEach(button => {
  button.addEventListener("click", () => {
    setTheme(button.dataset.themeChoice);
    showToast(`${button.dataset.themeChoice === "dark" ? "Dark" : "Light"} mode enabled.`);
  });
});

const today = new Date();
document.getElementById("todayLabel").textContent = today.toLocaleDateString("en-NG", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
});

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("mobileOverlay");
function closeMenu() { sidebar.classList.remove("open"); overlay.classList.remove("show"); }
document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.toggle("open"); overlay.classList.toggle("show");
});
overlay.addEventListener("click", closeMenu);

const questionBank = {
  "Use of English": [
    { q: "Choose the word nearest in meaning to ' diligent '.", options: ["Careless", "Hardworking", "Impatient", "Uncertain"], answer: 1, explanation: "Diligent means showing care and consistent effort in one's work." },
    { q: "Choose the correctly spelt word.", options: ["Accomodation", "Acommodation", "Accommodation", "Acomodation"], answer: 2, explanation: "'Accommodation' is spelt with double c and double m." },
    { q: "Which of these is a noun?", options: ["Quickly", "Beautiful", "Honesty", "Arrive"], answer: 2, explanation: "Honesty is an abstract noun because it names a quality." },
    { q: "Choose the opposite of ' scarce '.", options: ["Rare", "Limited", "Abundant", "Insufficient"], answer: 2, explanation: "Abundant means plentiful, which is the opposite of scarce." },
    { q: "Complete the sentence: Neither the teacher nor the students _____ present.", options: ["was", "were", "is", "has"], answer: 1, explanation: "With 'neither...nor', the verb generally agrees with the nearer subject. 'Students' is plural, so 'were' is used." }
  ],
  "Mathematics": [
    { q: "Solve for x: 3x + 5 = 20.", options: ["3", "5", "7", "15"], answer: 1, explanation: "Subtract 5 from both sides: 3x = 15. Divide by 3 to get x = 5." },
    { q: "What is 25% of 200?", options: ["25", "40", "50", "75"], answer: 2, explanation: "25% × 200 = 0.25 × 200 = 50." },
    { q: "Evaluate: 2³ + 4.", options: ["8", "10", "12", "16"], answer: 2, explanation: "2³ = 8, and 8 + 4 = 12." },
    { q: "Find the area of a rectangle of length 8 cm and width 5 cm.", options: ["13 cm²", "26 cm²", "40 cm²", "80 cm²"], answer: 2, explanation: "Area = length × width = 8 × 5 = 40 cm²." },
    { q: "Simplify: 3a + 2a − a.", options: ["2a", "4a", "5a", "6a"], answer: 1, explanation: "Combine like terms: (3 + 2 − 1)a = 4a." }
  ],
  "Physics": [
    { q: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Pascal"], answer: 2, explanation: "The SI unit of force is the newton (N)." },
    { q: "Which instrument is used to measure electric current?", options: ["Voltmeter", "Ammeter", "Barometer", "Thermometer"], answer: 1, explanation: "An ammeter measures electric current in a circuit." },
    { q: "Which form of energy is associated with a moving object?", options: ["Chemical", "Kinetic", "Nuclear", "Potential"], answer: 1, explanation: "Kinetic energy is the energy an object possesses due to its motion." },
    { q: "The approximate acceleration due to gravity near Earth's surface is:", options: ["3.0 m/s²", "6.7 m/s²", "9.8 m/s²", "12.5 m/s²"], answer: 2, explanation: "The commonly used approximate value is 9.8 m/s²." },
    { q: "Which quantity is measured in hertz?", options: ["Frequency", "Force", "Power", "Charge"], answer: 0, explanation: "Hertz (Hz) is the SI unit of frequency." }
  ],
  "Chemistry": [
    { q: "What is the chemical symbol for sodium?", options: ["S", "So", "Na", "N"], answer: 2, explanation: "The chemical symbol for sodium is Na, from the Latin name natrium." },
    { q: "A substance with a pH below 7 is generally:", options: ["Acidic", "Alkaline", "Neutral", "A salt"], answer: 0, explanation: "At standard conditions, a pH below 7 indicates an acidic solution." },
    { q: "Which gas is released when an acid reacts with many metals?", options: ["Oxygen", "Hydrogen", "Nitrogen", "Chlorine"], answer: 1, explanation: "Many acid-metal reactions produce a salt and hydrogen gas." },
    { q: "What is the smallest unit of an element that retains its chemical properties?", options: ["Cell", "Molecule", "Atom", "Ion"], answer: 2, explanation: "An atom is the smallest unit of an element that retains its chemical identity." },
    { q: "What is the formula of water?", options: ["CO₂", "H₂O", "O₂", "NaCl"], answer: 1, explanation: "A water molecule contains two hydrogen atoms and one oxygen atom." }
  ]
};

let activeQuestions = [];
let currentQuestion = 0;
let selectedAnswer = null;
let answered = false;
let sessionCorrect = 0;
let totalQuestions = 0;
let totalCorrect = 0;
let sessionsCompleted = 0;

const questionPanel = document.getElementById("questionPanel");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const questionCounter = document.getElementById("questionCounter");
const feedback = document.getElementById("questionFeedback");
const checkButton = document.getElementById("checkAnswer");
const nextButton = document.getElementById("nextQuestion");

function renderQuestion() {
  const item = activeQuestions[currentQuestion];
  selectedAnswer = null;
  answered = false;
  questionCounter.textContent = `Question ${currentQuestion + 1} of ${activeQuestions.length}`;
  document.getElementById("questionSubject").textContent = subjectSelect.value.toUpperCase();
  questionText.textContent = item.q;
  optionsList.innerHTML = "";
  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.addEventListener("click", () => {
      if (answered) return;
      selectedAnswer = index;
      optionsList.querySelectorAll("button").forEach((el, i) => el.classList.toggle("selected", i === index));
    });
    optionsList.appendChild(button);
  });
  feedback.classList.add("hidden");
  checkButton.classList.remove("hidden");
  nextButton.classList.add("hidden");
  checkButton.disabled = false;
  checkButton.textContent = "Check answer";
}

document.getElementById("beginPractice").addEventListener("click", () => {
  const bank = questionBank[subjectSelect.value] || questionBank["Use of English"];
  const requested = Number(document.getElementById("questionCount").value);
  activeQuestions = bank.slice(0, requested);
  currentQuestion = 0;
  sessionCorrect = 0;
  questionPanel.classList.remove("hidden");
  renderQuestion();
  questionPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

checkButton.addEventListener("click", () => {
  if (selectedAnswer === null) {
    showToast("Please select an answer first.");
    return;
  }
  const item = activeQuestions[currentQuestion];
  answered = true;
  totalQuestions++;
  const correct = selectedAnswer === item.answer;
  if (correct) { sessionCorrect++; totalCorrect++; }
  optionsList.querySelectorAll("button").forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add("selected");
  });
  feedback.textContent = `${correct ? "Correct!" : "Not quite."} ${item.explanation}`;
  feedback.classList.remove("hidden");
  checkButton.classList.add("hidden");
  nextButton.classList.remove("hidden");
  updateProgress();
});

nextButton.addEventListener("click", () => {
  if (currentQuestion < activeQuestions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    sessionsCompleted++;
    updateProgress();
    questionText.textContent = `Practice complete! You got ${sessionCorrect} out of ${activeQuestions.length} correct.`;
    optionsList.innerHTML = "";
    feedback.textContent = "Well done for completing this practice session. Review the explanations and keep practising.";
    feedback.classList.remove("hidden");
    checkButton.classList.add("hidden");
    nextButton.classList.add("hidden");
    questionCounter.textContent = "Session completed";
    showToast("Practice session completed.");
  }
});

function updateProgress() {
  document.getElementById("progressSessions").textContent = sessionsCompleted;
  document.getElementById("progressQuestions").textContent = totalQuestions;
  document.getElementById("progressCorrect").textContent = totalCorrect;
  document.getElementById("progressAccuracy").textContent = totalQuestions ? `${Math.round(totalCorrect / totalQuestions * 100)}%` : "—";
}

document.getElementById("premiumInfo").addEventListener("click", () => {
  showToast("Premium notifications will be available in a future update.");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
