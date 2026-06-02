const questions = [

{
    question: "Which language is used for web styling?",
    options: ["HTML","CSS","Python","Java"],
    answer: "CSS",
    explanation: "CSS is used to style and design web pages."
},

{
    question: "Which company developed Java?",
    options: [
        "Microsoft",
        "Sun Microsystems",
        "Google",
        "Apple"
    ],
    answer: "Sun Microsystems",
    explanation:
    "Java was originally developed by Sun Microsystems in 1995."
},

{
    question: "What does CPU stand for?",
    options: [
        "Central Processing Unit",
        "Computer Processing Unit",
        "Control Processing Unit",
        "Central Program Utility"
    ],
    answer: "Central Processing Unit",
    explanation:
    "CPU is the main processing component of a computer."
},

{
    question: "Which is a JavaScript Framework/Library?",
    options: [
        "React",
        "MySQL",
        "Linux",
        "Python"
    ],
    answer: "React",
    explanation:
    "React is a popular JavaScript library for building user interfaces."
},

{
    question: "Which HTML tag creates a hyperlink?",
    options: [
        "<p>",
        "<img>",
        "<a>",
        "<h1>"
    ],
    answer: "<a>",
    explanation:
    "The <a> tag is used to create hyperlinks."
}

];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement =
document.getElementById("question");

const optionsElement =
document.getElementById("options");

const explanationElement =
document.getElementById("explanation");

const nextButton =
document.getElementById("next-btn");

document.getElementById("total").textContent =
questions.length;

function loadQuestion(){

    answered = false;

    explanationElement.textContent = "";

    let q = questions[currentQuestion];

    document.getElementById("current").textContent =
    currentQuestion + 1;

    questionElement.textContent = q.question;

    optionsElement.innerHTML = "";

    q.options.forEach(option => {

        const button =
        document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        button.addEventListener("click", () => {

            if(answered) return;

            answered = true;

            if(option === q.answer){
                score++;
            }

            document
            .querySelectorAll(".option")
            .forEach(btn => {

                btn.disabled = true;

                if(btn.textContent === q.answer){
                    btn.classList.add("correct");
                }

                if(
                    btn.textContent === option &&
                    option !== q.answer
                ){
                    btn.classList.add("wrong");
                }
            });

            explanationElement.textContent =
            "Explanation: " + q.explanation;
        });

        optionsElement.appendChild(button);
    });
}

nextButton.addEventListener("click", () => {

    if(!answered){
        alert("Please select an answer first!");
        return;
    }

    currentQuestion++;

    if(currentQuestion < questions.length){

        loadQuestion();

    }else{

        document
        .getElementById("quiz-box")
        .classList.add("hidden");

        document
        .getElementById("result-box")
        .classList.remove("hidden");

        document
        .getElementById("score")
        .textContent =
        `Your Score: ${score} / ${questions.length}`;
    }
});

function restartQuiz(){

    currentQuestion = 0;
    score = 0;

    document
    .getElementById("quiz-box")
    .classList.remove("hidden");

    document
    .getElementById("result-box")
    .classList.add("hidden");

    loadQuestion();
}

loadQuestion();