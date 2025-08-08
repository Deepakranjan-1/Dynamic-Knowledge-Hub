document.addEventListener('DOMContentLoaded', () => {

    // --- QUIZ ELEMENTS & LOGIC ---
    const quizQuestions = [
        {
            question: "What does CSS stand for?",
            answers: [
                { text: "Cascading Style Sheets", correct: true },
                { text: "Creative Style System", correct: false },
                { text: "Computer Style Syntax", correct: false },
                { text: "Colorful Style Sheets", correct: false }
            ]
        },
        {
            question: "Which HTML tag is used to link a JavaScript file?",
            answers: [
                { text: "<js>", correct: false },
                { text: "<scripting>", correct: false },
                { text: "<javascript>", correct: false },
                { text: "<script>", correct: true }
            ]
        },
        {
            question: "Which property is used to change the background color in CSS?",
            answers: [
                { text: "color", correct: false },
                { text: "background-color", correct: true },
                { text: "bgcolor", correct: false },
                { text: "background", correct: false }
            ]
        },
        {
            question: "What does the `===` operator do in JavaScript?",
            answers: [
                { text: "Assigns a value", correct: false },
                { text: "Compares values for equality", correct: false },
                { text: "Compares both value and type for equality", correct: true },
                { text: "Creates a new variable", correct: false }
            ]
        },
        {
            question: "Which of these is a popular JavaScript framework/library?",
            answers: [
                { text: "React", correct: true },
                { text: "Laravel", correct: false },
                { text: "Django", correct: false },
                { text: "Sass", correct: false }
            ]
        }
    ];

    const startBtn = document.getElementById('start-btn');
    const restartBtn = document.getElementById('restart-btn');
    const nextBtn = document.getElementById('next-btn');
    
    const startScreen = document.getElementById('quiz-start-screen');
    const questionScreen = document.getElementById('quiz-question-screen');
    const endScreen = document.getElementById('quiz-end-screen');

    const questionTextElement = document.getElementById('question-text');
    const answerButtonsElement = document.getElementById('answer-buttons');
    const finalScoreElement = document.getElementById('final-score');
    
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    let currentQuestionIndex, score;

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', showNextQuestion);
    restartBtn.addEventListener('click', startQuiz);

    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        startScreen.classList.add('hide');
        endScreen.classList.add('hide');
        questionScreen.classList.remove('hide');
        nextBtn.classList.add('hide');
        showNextQuestion();
    }

    function showNextQuestion() {
        resetState();
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion(quizQuestions[currentQuestionIndex]);
            updateProgressBar();
        } else {
            showFinalScore();
        }
    }

    function showQuestion(question) {
        questionTextElement.innerText = question.question;
        question.answers.forEach(answer => {
            const button = document.createElement('button');
            button.innerText = answer.text;
            button.classList.add('btn');
            if (answer.correct) {
                button.dataset.correct = answer.correct;
            }
            button.addEventListener('click', selectAnswer);
            answerButtonsElement.appendChild(button);
        });
    }

    function selectAnswer(e) {
        const selectedBtn = e.target;
        const correct = selectedBtn.dataset.correct === "true";

        if (correct) {
            score++;
        }

        Array.from(answerButtonsElement.children).forEach(button => {
            setStatusClass(button, button.dataset.correct === "true");
            button.disabled = true; // Disable buttons after selection
        });

        nextBtn.classList.remove('hide');
        currentQuestionIndex++;
    }

    function setStatusClass(element, correct) {
        clearStatusClass(element);
        if (correct) {
            element.classList.add('correct');
        } else {
            element.classList.add('wrong');
        }
    }

    function clearStatusClass(element) {
        element.classList.remove('correct');
        element.classList.remove('wrong');
    }

    function resetState() {
        nextBtn.classList.add('hide');
        while (answerButtonsElement.firstChild) {
            answerButtonsElement.removeChild(answerButtonsElement.firstChild);
        }
    }
    
    function updateProgressBar() {
        const progressPercentage = ((currentQuestionIndex) / quizQuestions.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;
        progressText.innerText = `Question ${currentQuestionIndex + 1}/${quizQuestions.length}`;
    }

    function showFinalScore() {
        questionScreen.classList.add('hide');
        endScreen.classList.remove('hide');
        finalScoreElement.innerText = `${score}`;
    }

    // --- API FETCHING LOGIC ---
    const fetchFactBtn = document.getElementById('fetch-fact-btn');
    const factTextElement = document.getElementById('fact-text');
    const loader = document.getElementById('loader');

    const API_URL = 'https://uselessfacts.jsph.pl/api/v2/facts/random?language=en';

    async function fetchTechFact() {
        factTextElement.classList.add('hide');
        loader.classList.remove('hide');
        fetchFactBtn.disabled = true;

        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            const data = await response.json();
            factTextElement.innerText = data.text;
        } catch (error) {
            console.error("Failed to fetch fact:", error);
            factTextElement.innerText = "Oops! Couldn't fetch a fact. Please try again.";
        } finally {
            loader.classList.add('hide');
            factTextElement.classList.remove('hide');
            fetchFactBtn.disabled = false;
        }
    }

    fetchFactBtn.addEventListener('click', fetchTechFact);
    // Fetch a fact on initial page load
    fetchTechFact();

});