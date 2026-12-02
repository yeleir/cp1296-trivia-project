"use strict";

const questions = [
    {
        question: "What State is Grand Theft Auto's Vice City based off?",
        options: ["Flordia", "Ohio", "California", "Las Vegas"],
        correctAnswer: 0,
        image: "images/placeholder.jpg"
    },
    {
        question: "What State is Grand Theft Auto's San Andreas based off?",
        options: ["Flordia", "Ohio", "California", "Las Vegas"],
        correctAnswer: 2,
        image: "images/placeholder.jpg"
    },
    {
        question: "What State is Grand Theft Auto VI based off?",
        options: ["Flordia", "Ohio", "California", "Las Vegas"],
        correctAnswer: 0,
        image: "images/placeholder.jpg"
    }
];

const getElement = selector => document.querySelector(selector);
let currentIndex = 0;

const displayQuestion = () => {
    const currentQuestion = questions[currentIndex];
    getElement("#question-text").textContent = currentQuestion.question;
    getElement("#progress-text").textContent = `Question ${currentIndex + 1} of 10`;
};

document.addEventListener("DOMContentLoaded", () => {
    displayQuestion();
});