
document.addEventListener("DOMContentLoaded", function () {

    // GET SELECTED SUBJECTS
    const savedSubjects = JSON.parse(
        localStorage.getItem("hpcSelectedSubjects") || "[]"
    );

    const subjects = savedSubjects.length === 4
        ? savedSubjects
        : ["Use of English", "Mathematics", "Physics", "Chemistry"];

    // SAMPLE QUESTIONS FOR EACH SUBJECT
    const questionBank = {

        "Use of English": [
            {
                question: "Choose the word nearest in meaning to Abundant.",
                options: ["Scarce", "Plentiful", "Empty", "Limited"],
                answer: 1
            },
            {
                question: "Choose the opposite of Ancient.",
                options: ["Old", "Modern", "Historic", "Past"],
                answer: 1
            }
        ],

        "Mathematics": [
            {
                question: "Calculate 5 + 7 × 2.",
                options: ["24", "19", "17", "14"],
                answer: 1
            },
            {
                question: "Solve: 2x + 4 = 10.",
                options: ["2", "3", "4", "5"],
                answer: 1
            }
        ],

        "Physics": [
            {
                question: "What is the SI unit of force?",
                options: ["Joule", "Newton", "Watt", "Pascal"],
                answer: 1
            },
            {
                question: "Which instrument measures electric current?",
                options: ["Voltmeter", "Thermometer", "Ammeter", "Barometer"],
                answer: 2
            }
        ],

        "Chemistry": [
            {
                question: "What is the chemical symbol for oxygen?",
                options: ["O", "Ox", "Og", "Om"],
                answer: 0
            },
            {
                question: "What is the pH of neutral water at room temperature?",
                options: ["2", "5", "7", "14"],
                answer: 2
            }
        ],

        "Biology": [
            {
                question: "What is the basic unit of life?",
                options: ["Tissue", "Cell", "Organ", "System"],
                answer: 1
            },
            {
                question: "Which organ pumps blood around the body?",
                options: ["Liver", "Lungs", "Heart", "Kidney"],
                answer: 2
            }
        ],

        "Economics": [
            {
                question: "What is economics mainly concerned with?",
                options: [
                    "Scarce resources",
                    "Weather",
                    "Literature",
                    "History"
                ],
                answer: 0
            },
            {
                question: "Demand generally increases when price:",
                options: ["Increases", "Falls", "Remains fixed", "Doubles"],
                answer: 1
            }
        ],

        "Government": [
            {
                question: "What is democracy?",
                options: [
                    "Rule by one person",
                    "Rule by the people",
                    "Military rule",
                    "Rule by judges"
                ],
                answer: 1
            },
            {
                question: "Which arm of government makes laws?",
                options: ["Executive", "Judiciary", "Legislature", "Police"],
                answer: 2
            }
        ],

        "Literature in English": [
            {
                question: "A comparison using 'like' or 'as' is called:",
                options: ["Metaphor", "Simile", "Irony", "Hyperbole"],
                answer: 1
            },
            {
                question: "The main character in a story is called:",
                options: ["Antagonist", "Protagonist", "Narrator", "Editor"],
                answer: 1
            }
        ],

        "Commerce": [
            {
                question: "Commerce involves the exchange of:",
                options: ["Goods and services", "Only money", "Only land", "Only labour"],
                answer: 0
            },
            {
                question: "A retailer sells goods mainly to:",
                options: ["Manufacturers", "Final consumers", "Wholesalers", "Exporters"],
                answer: 1
            }
        ],

        "Accounting": [
            {
                question: "The accounting equation is:",
                options: [
                    "Assets = Liabilities + Capital",
                    "Assets = Income - Expenses",
                    "Capital = Sales + Purchases",
                    "Liabilities = Assets + Capital"
                ],
                answer: 0
            },
            {
                question: "Which book records transactions first?",
                options: ["Ledger", "Journal", "Balance sheet", "Cash book"],
                answer: 1
            }
        ]

    };

    // PREPARE QUESTIONS
    const examQuestions = {};

    subjects.forEach(function (subject) {
        examQuestions[subject] = questionBank[subject] || [
            {
                question: "Sample question for " + subject,
                options: ["Option A", "Option B", "Option C", "Option D"],
                answer: 0
            }
        ];
    });

    let currentSubjectIndex = 0;
    let currentQuestion = 0;

    const answers = {};

    subjects.forEach(subject => {
        answers[subject] = new Array(examQuestions[subject].length).fill(null);
    });

    let timeLeft = 30 * 60;
    let examFinished = false;

    const subjectTabs = document.getElementById("subject-tabs");
    const questionNumber = document.getElementById("question-number");
    const questionText = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options-container");
    const questionPalette = document.getElementById("question-palette");

    const previousBtn = document.getElementById("previous-btn");
    const nextBtn = document.getElementById("next-btn");
    const submitBtn = document.getElementById("submit-btn");
    const timerDisplay = document.getElementById("timer");

    // SUBJECT TABS
    function displaySubjectTabs() {
        subjectTabs.innerHTML = "";

        subjects.forEach((subject, index) => {
            const button = document.createElement("button");

            button.textContent = subject;
            button.className = "subject-tab";

            if (index === currentSubjectIndex) {
                button.classList.add("active");
            }

            button.addEventListener("click", function () {
                currentSubjectIndex = index;
                currentQuestion = 0;
                displayExam();
            });

            subjectTabs.appendChild(button);
        });
    }

    // DISPLAY QUESTION
    function displayQuestion() {
        const subject = subjects[currentSubjectIndex];
        const questions = examQuestions[subject];
        const question = questions[currentQuestion];

        questionNumber.textContent =
            "Question " + (currentQuestion + 1) + " of " + questions.length;

        questionText.textContent = question.question;

        optionsContainer.innerHTML = "";

        question.options.forEach(function (option, index) {
            const label = document.createElement("label");
            label.className = "option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "answer";
            radio.checked = answers[subject][currentQuestion] === index;

            radio.addEventListener("change", function () {
                answers[subject][currentQuestion] = index;
                displayPalette();
            });

            const span = document.createElement("span");
            span.textContent =
                String.fromCharCode(65 + index) + ". " + option;

            label.appendChild(radio);
            label.appendChild(span);

            optionsContainer.appendChild(label);
        });

        previousBtn.disabled = currentQuestion === 0;
        nextBtn.disabled = currentQuestion === questions.length - 1;

        displayPalette();
    }

    // QUESTION PALETTE
    function displayPalette() {
        const subject = subjects[currentSubjectIndex];

        questionPalette.innerHTML = "";

        examQuestions[subject].forEach(function (question, index) {
            const button = document.createElement("button");

            button.textContent = index + 1;
            button.className = "palette-btn";

            if (answers[subject][index] !== null) {
                button.classList.add("answered");
            }

            if (index === currentQuestion) {
                button.classList.add("active");
            }

            button.addEventListener("click", function () {
                currentQuestion = index;
                displayExam();
            });

            questionPalette.appendChild(button);
        });
    }

    // DISPLAY COMPLETE EXAM
    function displayExam() {
        displaySubjectTabs();
        displayQuestion();
    }

    // NAVIGATION
    nextBtn.addEventListener("click", function () {
        const subject = subjects[currentSubjectIndex];

        if (currentQuestion < examQuestions[subject].length - 1) {
            currentQuestion++;
            displayExam();
        }
    });

    previousBtn.addEventListener("click", function () {
        if (currentQuestion > 0) {
            currentQuestion--;
            displayExam();
        }
    });

    // TIMER
    function updateTimer() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        if (timeLeft <= 0) {
            finishExam();
            return;
        }

        timeLeft--;
    }

    const examTimer = setInterval(updateTimer, 1000);
    updateTimer();

    // SUBMIT EXAM
    function finishExam() {
        if (examFinished) return;

        examFinished = true;
        clearInterval(examTimer);

        let totalCorrect = 0;
        let totalQuestions = 0;
        let reviewHTML = "";

        subjects.forEach(function (subject) {
            let correct = 0;

            examQuestions[subject].forEach(function (question, index) {
                totalQuestions++;

                if (answers[subject][index] === question.answer) {
                    correct++;
                    totalCorrect++;
                }
            });

            reviewHTML += `
                <div class="review-item">
                    <h3>${subject}</h3>
                    <p>Correct answers: ${correct} / ${examQuestions[subject].length}</p>
                </div>
            `;
        });

        const wrong = Object.values(answers)
            .flat()
            .filter(answer => answer !== null).length - totalCorrect;

        const unanswered = totalQuestions - totalCorrect - wrong;

        const percentage = Math.round(
            (totalCorrect / totalQuestions) * 100
        );

        document.querySelector(".exam-container").innerHTML = `
            <section class="question-section result-section">
                <h2>Examination Completed!</h2>
                <h1>${percentage}%</h1>
                <h3>Overall Score</h3>

                <div class="result-summary">
                    <p>Total Questions: ${totalQuestions}</p>
                    <p>Correct: ${totalCorrect}</p>
                    <p>Wrong: ${wrong}</p>
                    <p>Unanswered: ${unanswered}</p>
                </div>

                <h2>Subject Results</h2>
                ${reviewHTML}

                <button onclick="location.reload()">Try Again</button>
            </section>
        `;
    }

    submitBtn.addEventListener("click", function () {
        const confirmed = confirm(
            "Are you sure you want to submit your examination?"
        );

        if (confirmed) {
            finishExam();
        }
    });

    // START
    displayExam();

});
