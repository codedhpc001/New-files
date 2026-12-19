
// ===================================
// HPC JAMBTUTOR - SUBJECT SELECTION
// ===================================

const checkboxes = document.querySelectorAll(
    '#subject-list input[type="checkbox"]'
);

const selectionCount = document.getElementById(
    'selection-count'
);

const errorMessage = document.getElementById(
    'error-message'
);

const continueBtn = document.getElementById(
    'continue-btn'
);

let selectedSubjects = [];

// ===================================
// UPDATE SUBJECT SELECTION
// ===================================

checkboxes.forEach((checkbox) => {

    checkbox.addEventListener('change', () => {

        selectedSubjects = Array.from(checkboxes)
            .filter(item => item.checked)
            .map(item => item.value);

        if (selectedSubjects.length > 3) {

            checkbox.checked = false;

            selectedSubjects = Array.from(checkboxes)
                .filter(item => item.checked)
                .map(item => item.value);

            errorMessage.textContent =
                "You can only select three additional subjects.";

        } else {

            errorMessage.textContent = "";

        }

        selectionCount.textContent =
            `${selectedSubjects.length} of 3 additional subjects selected`;

    });

});

// ===================================
// CONTINUE TO EXAMINATION
// ===================================

continueBtn.addEventListener('click', () => {

    if (selectedSubjects.length !== 3) {

        errorMessage.textContent =
            "Please select exactly three additional subjects.";

        return;

    }

    const allSubjects = [
        "Use of English",
        ...selectedSubjects
    ];

    localStorage.setItem(
        "hpcSelectedSubjects",
        JSON.stringify(allSubjects)
    );

    window.location.href = "exam.html";

});
