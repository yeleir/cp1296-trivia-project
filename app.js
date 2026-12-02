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

document.addEventListener("DOMContentLoaded", () => {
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