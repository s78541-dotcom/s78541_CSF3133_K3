// 1. Questions Array: Stores questions, options, and correct answer
const questions = [
    {
        question: "Which HTML tag is used to embed JavaScript code?",
        options: ["<javascript>", "<script>", "<js>", "<code>"],
        answer: "<script>"
    },
    {
        question: "Which method is used to select an HTML element by its ID?",
        options: [
            "document.queryId()",
            "document.getElementById()",
            "document.getElement()",
            "document.selectId()"
        ],
        answer: "document.getElementById()"
    },
    {
        question: "Which event occurs when a user right-clicks on an HTML element?",
        options: ["onclick", "onmouseover", "contextmenu", "onchange"],
        answer: "contextmenu"
    },
    {
        question: "What does Math.random() return in JavaScript?",
        options: [
            "A random integer between 1 and 100",
            "A floating-point number from 0 (inclusive) up to 1 (exclusive)",
            "A boolean value",
            "The smallest integer greater than or equal to a number"
        ],
        answer: "A floating-point number from 0 (inclusive) up to 1 (exclusive)"
    },
    {
        question: "Which function checks if a value is Not-a-Number?",
        options: ["isNull()", "isNumber()", "isNaN()", "checkNum()"],
        answer: "isNaN()"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answeredCurrent = false;

// 2. shuffleQuestions(): Randomly shuffles the questions array
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
}

// 3. startTimer(): Sets a countdown timer for each question
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    document.getElementById("timer").textContent = `Time Left: ${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = `Time Left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

function handleTimeOut() {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const currentQ = questions[currentQuestionIndex];
    const feedbackEl = document.getElementById("feedback");
    feedbackEl.textContent = `Time's up! The correct answer was: ${currentQ.answer}`;
    feedbackEl.className = "feedback incorrect";

    disableOptions();
    document.getElementById("submit-btn").style.display = "none";
    document.getElementById("next-btn").style.display = "inline-block";
}

// 4. displayQuestion(): Displays the current question and answer options
function displayQuestion() {
    answeredCurrent = false;
    const currentQ = questions[currentQuestionIndex];

    document.getElementById("question-progress").textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    document.getElementById("question-text").textContent = currentQ.question;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    currentQ.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "option-label";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "quiz-option";
        radio.value = option;
        radio.id = `option-${index}`;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(option));
        optionsContainer.appendChild(label);
    });

    document.getElementById("feedback").textContent = "";
    document.getElementById("submit-btn").style.display = "inline-block";
    document.getElementById("next-btn").style.display = "none";
}

function disableOptions() {
    const radios = document.querySelectorAll('input[name="quiz-option"]');
    radios.forEach(radio => (radio.disabled = true));
}

// 5. checkAnswer(): Checks whether the selected answer is correct and updates the score
function checkAnswer() {
    if (answeredCurrent) return;

    const selectedOption = document.querySelector('input[name="quiz-option"]:checked');
    if (!selectedOption) {
        alert("Please select an answer before submitting!");
        return;
    }

    clearInterval(timerInterval);
    answeredCurrent = true;

    const userAnswer = selectedOption.value;
    const correctAnswer = questions[currentQuestionIndex].answer;
    const feedbackEl = document.getElementById("feedback");

    if (userAnswer === correctAnswer) {
        score++;
        feedbackEl.textContent = "Correct! Well done.";
        feedbackEl.className = "feedback correct";
    } else {
        feedbackEl.textContent = `Incorrect! The correct answer is: ${correctAnswer}`;
        feedbackEl.className = "feedback incorrect";
    }

    disableOptions();
    document.getElementById("submit-btn").style.display = "none";
    document.getElementById("next-btn").style.display = "inline-block";
}

// 6. nextQuestion(): Moves to the next question, resetting the timer and updating score
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
        startTimer();
    } else {
        // Quiz finished - display final score in footer
        clearInterval(timerInterval);
        document.getElementById("quiz-body").style.display = "none";
        document.getElementById("score-display").textContent =
            `Quiz Completed! Your Final Score: ${score} / ${questions.length}`;
        document.getElementById("restart-btn").style.display = "inline-block";
    }
}

// 7. startQuiz(): Starts the quiz by shuffling questions, displaying first question, and starting timer
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    document.getElementById("quiz-body").style.display = "block";
    document.getElementById("score-display").textContent = "";
    document.getElementById("restart-btn").style.display = "none";

    shuffleQuestions();
    displayQuestion();
    startTimer();
}

// Initialize the quiz on page load
window.onload = startQuiz;