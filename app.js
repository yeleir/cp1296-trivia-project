const questions = [
    {
        text: "Who is the main character in GTA: Vice City?",
        options: ["Carl Johnson", "Tommy Vercetti", "Niko Bellic", "Claude"],
        correctIndex: 1
    }
];

function displayQuestion(question) {
    document.querySelector("#question-text").textContent = question.text;

    const optionsContainer = document.querySelector("#options-container");
    optionsContainer.textContent = "";

    for (let i = 0; i < question.options.length; i++) {
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = i;

        const label = document.createElement("label");
        label.className = "option-label";
        label.append(radio, question.options[i]);

        optionsContainer.appendChild(label);
    }
}

displayQuestion(questions[0]);

const answerForm = document.querySelector("#answer-form");
const quizFeedback = document.querySelector("#quiz-feedback");

answerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedAnswer = answerForm.querySelector('input[name="answer"]:checked');

    if (selectedAnswer === null) {
        quizFeedback.textContent = "Choose an answer first.";
        return;
    }

    quizFeedback.textContent = "";
});