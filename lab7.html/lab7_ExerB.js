// Select all required form fields and progress bar elements
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("progressBar");
const progressMsg = document.getElementById("progressMsg");
const joinForm = document.getElementById("joinForm");
const contactBtn = document.getElementById("contactBtn");

// Update progress bar (25% per filled field)
function updateProgress() {
    let filledCount = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percent = filledCount * 25;
    progressBar.style.width = percent + "%";
    progressBar.textContent = percent + "%";

    if (percent === 100) {
        progressMsg.textContent = "Ready to submit!";
    } else {
        progressMsg.textContent = "";
    }
}

// Listen for typing and dropdown changes on every tracked field
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Handle Contact button click on the Coach profile card
contactBtn.addEventListener("click", function () {
    alert("You can reach Coach Amirul at coach@kampusfit.edu.my");
});

// Handle form submission
joinForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit Club! Your application has been submitted.");
    joinForm.reset();
    updateProgress();
});