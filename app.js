"use strict";

const questions = [
    {
        question: "What State is Grand Theft Auto's Vice City based off?",
        options: ["Florida", "Ohio", "California", "Las Vegas"],
        correctAnswer: 0,
        image: "images/placeholder.jpg"
    },
    {
        question: "What State is Grand Theft Auto's San Andreas based off?",
        options: ["Florida", "Ohio", "California", "Las Vegas"],
        correctAnswer: 2,
        image: "images/placeholder.jpg"
    },
    {
        question: "What State is Grand Theft Auto VI based off?",
        options: ["Florida", "Ohio", "California", "Las Vegas"],
        correctAnswer: 0,
        image: "images/placeholder.jpg"
    }
];

const getElement = selector => document.querySelector(selector);
let currentIndex = 0;
let score = 0;

const displayQuestion = () => {
    const currentQuestion = questions[currentIndex];
    getElement("#question-text").textContent = currentQuestion.question;

    const questionImage = getElement("#question-image");
    questionImage.hidden = currentQuestion.image === "";
    if (!questionImage.hidden) {
        questionImage.src = currentQuestion.image;
    }

    getElement("#progress-text").textContent = `Question ${currentIndex + 1} of 10`;


    const optionsContainer = getElement("#options-container");
    optionsContainer.textContent = "";

    for (let i = 0; i < currentQuestion.options.length; i++) {
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = i;

        const label = document.createElement("label");
        label.className = "option-label";
        label.append(radio, currentQuestion.options[i]);

        optionsContainer.appendChild(label);
    }
};

const setupCustomQuestionForm = () => {
    const addQuestionForm = getElement("#add-question-form");
    const formStatus = getElement("#form-status");
    const requiredFields = addQuestionForm.querySelectorAll("[required]");

    addQuestionForm.addEventListener("submit", event => {
        event.preventDefault();
        formStatus.textContent = "";
        let isValid = true;

        for (const field of requiredFields) {
            const error = field.parentElement.querySelector(".error-msg");
            error.textContent = "";

            if (field.value.trim() === "") {
                error.textContent = "This field is required.";
                isValid = false;
            }
        }

        if (!isValid) {
            return;
        }

        const newQuestion = {
            question: getElement("#new-question").value.trim(),
            options: [
                getElement("#option-a").value.trim(),
                getElement("#option-b").value.trim(),
                getElement("#option-c").value.trim(),
                getElement("#option-d").value.trim()
            ],
            correctAnswer: Number(getElement("#correct-answer").value),
            image: getElement("#image-url").value.trim()
        };

        try {
            const savedQuestions = loadCustomQuestions();
            savedQuestions.push(newQuestion);
            localStorage.setItem(customQuestionsKey, JSON.stringify(savedQuestions));
        } catch {
            formStatus.textContent = "The question could not be saved in this browser.";
            return;
        }

        if (currentIndex < questions.length) {
            questions.push(newQuestion);
            formStatus.textContent = "Question saved to the pool.";
        } else {
            formStatus.textContent = "Question saved. Reload the page to play it.";
        }

        addQuestionForm.reset();
    });
};

document.addEventListener("DOMContentLoaded", () => {
    setupCustomQuestionForm();
    displayQuestion();

    const answerForm = getElement("#answer-form");
    const quizFeedback = getElement("#quiz-feedback");

    answerForm.addEventListener("submit", event => {
        event.preventDefault();

        const selectedAnswer = answerForm.querySelector('input[name="answer"]:checked');

        if (selectedAnswer === null) {
            quizFeedback.textContent = "Choose an answer first.";
            return;
        }

        quizFeedback.textContent = "";

        const currentQuestion = questions[currentIndex];

        if (Number(selectedAnswer.value) === currentQuestion.correctAnswer) {
            score++;
            getElement("#score-tracker").textContent = `Score: ${score}`;
        }

        currentIndex++;

        if (currentIndex < questions.length) {
            displayQuestion();
        } else {
            quizFeedback.textContent = `Quiz over! Final score: ${score} of ${questions.length}`;
        }
    });
});