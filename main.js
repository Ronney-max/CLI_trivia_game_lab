// Trivia Quiz Game

// Quiz Data 
const quizQuestions = [
    {
    question: "How many planets do we have on the solar system?",
    choices : ["A: 5" , "B: 12" , "C: 9"],
    answer : "B"
    },

    {
     question: "What is pi represented by?",
     Choice: ["A: 3.14" , "B: 22.7", "C: 3.5"],
     answer: "A" 
    },

    {
    question: "A dozen is represented by?",
    choice: ["A: 6" , "B: 8" , "C: 12"],
    answer: "C"
    }
];
 
// Global Variables
let score = 0;
let currentIndex = 0;
let timer;
let timeLeft = 20

// Function: Start game

function startGame() {
    console.clear();
    console.log("Quiz started!");
    currentQuestion = 0;
    score = 0;
    timeLeft = 20;

    startTimer();
    showQuestion();
}

// TIMER (ASYNC FUNCTION)

function startTimer() {
    timer = setInterval( () => {
     timeLeft--;
     console.log(`Time Left: ${timeLeft}s`);

     if(timeLeft <= 0) {
    clearInterval(timer);
    endQuiz()};
    }, 1000);
}

// DISPLAY QUESTION

function showQuestion() {
    let q = quizQuestions(currentQuestion);

    console.log(`Question ${currentQuestion = 1}: ${q.question}`)

    // using map()to print each option

    q.choices.map((choice, index) => {
        console.log(`${index + 1}. ${choice}`);
    });
}

// SELECT ANSWER

function chooseAnswer (choiceNum) {
    let q = quizQuestions(currentQuestion);
    let selected = q.choices(choiceNum - 1);

    if (selected) {
        console.log("Invalid option. Try again.");
        return;
    }

    // Feedback for user

    if (selected === q.answer){
        console.log("correct!");
        score++;
    } else {
        console.log(`wrong! Correct answer: ${q.answer}`);
    }

    currentQuestion++;
    
    if(currentQuestion < quizQuestions.length) {
            showQuestion();
        } else {
            endQuiz();
        }
}

// END GAME

function endQuiz(){
    clearInterval(timer);
    console.log("QUIZ OVER!");
    console.log(`Final Score: ${score} / ${quizQuestions}`);

    if(score === quizQuestions.length){
        console.log("Excellent! Perfect score!");
    } else if (score > 0){
        console.log("Good job! Try again to improve!");
    } else {
        console.log("Keep practicing!");
    }
}

// AUTO START FOR TESTING

