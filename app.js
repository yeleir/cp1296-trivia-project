"use strict";

const baseQuestions = [
    {
        question: "What State is Grand Theft Auto's Vice City based off?",
        options: ["Florida", "Ohio", "California", "Nevada"],
        correctAnswer: 0,
        image: "images/vice-city.jpg"
    },
    {
        question: "What State is Grand Theft Auto's San Andreas based off?",
        options: ["Florida", "Ohio", "California", "Texas"],
        correctAnswer: 2,
        image: "images/san-andreas.jpg"
    },
    {
        question: "What State is Grand Theft Auto VI based off?",
        options: ["Florida", "New York", "California", "Georgia"],
        correctAnswer: 0,
        image: "images/gta6.jpg"
    },
    {
        question: "Who is the main protagonist of Grand Theft Auto: Vice City?",
        options: ["Carl Johnson", "Tommy Vercetti", "Niko Bellic", "Claude"],
        correctAnswer: 1,
        image: "images/tommy-vercetti.jpg"
    },
    {
        question: "What is the name of the street gang Carl 'CJ' Johnson belongs to in GTA: San Andreas?",
        options: ["Ballas", "Los Santos Vagos", "Grove Street Families", "Varrios Los Aztecas"],
        correctAnswer: 2,
        image: "images/grove-street.jpg"
    },
    {
        question: "Which city is Grand Theft Auto IV primarily set in?",
        options: ["Vice City", "Los Santos", "Liberty City", "Las Venturas"],
        correctAnswer: 2,
        image: "images/liberty-city.jpg"
    },
    {
        question: "How many playable protagonists are featured in Grand Theft Auto V's story mode?",
        options: ["One", "Two", "Three", "Four"],
        correctAnswer: 2,
        image: "images/gtav-trio.jpg"
    },
    {
        question: "Which GTA V protagonist previously worked as a bank robber with Michael Townley in North Yankton?",
        options: ["Franklin Clinton", "Trevor Philips", "Lamar Davis", "Lester Crest"],
        correctAnswer: 1,
        image: "images/trevor-philips.jpg"
    },
    {
        question: "What is the name of Niko Bellic's cousin who convinces him to move to Liberty City in GTA IV?",
        options: ["Roman Bellic", "Vlad Glebov", "Brucie Kibbutz", "Dimitri Rascalov"],
        correctAnswer: 0,
        image: "images/niko-roman.jpg"
    },
    {
        question: "Which real-world city is Las Venturas in GTA: San Andreas modeled after?",
        options: ["Los Angeles", "San Francisco", "Las Vegas", "Miami"],
        correctAnswer: 2,
        image: "images/las-venturas.jpg"
    },
    {
        question: "What is the name of the corrupt LSPD officer who frames CJ in GTA: San Andreas?",
        options: ["Officer Frank Tenpenny", "Officer Eddie Pulaski", "Officer Jimmy Hernandez", "Detective Ray Machowski"],
        correctAnswer: 0,
        image: "images/tenpenny.jpg"
    },
    {
        question: "Which Grand Theft Auto game was the first in the series to use a 3D third-person perspective?",
        options: ["Grand Theft Auto 2", "Grand Theft Auto III", "Grand Theft Auto: Vice City", "Grand Theft Auto: London 1969"],
        correctAnswer: 1,
        image: "images/gta3.jpg"
    },
    {
        question: "What is the name of the desert county surrounding Sandy Shores in Grand Theft Auto V?",
        options: ["Red County", "Bone County", "Blaine County", "Flint County"],
        correctAnswer: 2,
        image: "images/blaine-county.jpg"
    },
    {
        question: "In Grand Theft Auto: Vice City, what is the name of the nightclub Tommy Vercetti buys?",
        options: ["The Malibu Club", "Maisonette 9", "Bahama Mamas", "The Diamond"],
        correctAnswer: 0,
        image: "images/malibu-club.jpg"
    },
    {
        question: "Which studio develops the Grand Theft Auto series?",
        options: ["Rockstar North", "Naughty Dog", "Ubisoft Montreal", "Bethesda Game Studios"],
        correctAnswer: 0,
        image: "images/rockstar-north.jpg"
    }
];

const getElement = selector => document.querySelector(selector);
const customQuestionsKey = "gtaTriviaCustomQuestions";
const roundLength = 10;

let questions = [];
let currentIndex = 0;
let score = 0;

const pickRandomQuestions = (list, count) => {
    const remaining = [...list];
    const selected = [];

    while (selected.length < count && remaining.length > 0) {
        const randomIndex = Math.floor(Math.random() * remaining.length);
        const picked = remaining.splice(randomIndex, 1)[0];
        selected.push(picked);
    }

    return selected;
};

const loadCustomQuestions = () => {
    try {
        const stored = localStorage.getItem(customQuestionsKey);
        if (!stored) {
            return [];
        }
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const ensurePlayAgainButton = () => {
    let playAgainBtn = getElement("#play-again-btn");
    if (!playAgainBtn) {
        playAgainBtn = document.createElement("button");
        playAgainBtn.type = "button";
        playAgainBtn.id = "play-again-btn";
        playAgainBtn.textContent = "Play Again";
        playAgainBtn.addEventListener("click", () => {
            startRound();
        });
        getElement("#quiz-feedback").insertAdjacentElement("afterend", playAgainBtn);
    }
    playAgainBtn.hidden = false;
};

const startRound = () => {
    const fullPool = [...baseQuestions, ...loadCustomQuestions()];
    questions = pickRandomQuestions(fullPool, roundLength);
    currentIndex = 0;
    score = 0;
    getElement("#score-tracker").textContent = "Score: 0";
    getElement("#quiz-feedback").textContent = "";

    const playAgainBtn = getElement("#play-again-btn");
    if (playAgainBtn) {
        playAgainBtn.hidden = true;
    }

    displayQuestion();
};

const displayQuestion = () => {
    const currentQuestion = questions[currentIndex];
    getElement("#question-text").textContent = currentQuestion.question;

    const questionImage = getElement("#question-image");
    questionImage.hidden = currentQuestion.image === "";
    if (!questionImage.hidden) {
        questionImage.src = currentQuestion.image;
        questionImage.alt = currentQuestion.question;
    }

    getElement("#progress-text").textContent = `Question ${currentIndex + 1} of ${questions.length}`;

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

        formStatus.textContent = "Question saved! Reload or start a new round to see it in the random pool.";
        addQuestionForm.reset();
    });
};

document.addEventListener("DOMContentLoaded", () => {
    setupCustomQuestionForm();
    startRound();

    const answerForm = getElement("#answer-form");
    const quizFeedback = getElement("#quiz-feedback");

    answerForm.addEventListener("submit", event => {
        event.preventDefault();

        if (currentIndex >= questions.length) {
            return;
        }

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
            ensurePlayAgainButton();
        }
    });
});