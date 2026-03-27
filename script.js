// Quiz Data - Computer Science Questions Database
const questions = [
    {
        question: "What does CPU stand for?",
        options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing Unit"],
        correctAnswer: 0,
        explanation: "CPU stands for Central Processing Unit, the brain of the computer."
    },
    {
        question: "Which programming language is known as the 'mother of all languages'?",
        options: ["C", "Assembly", "Fortran", "COBOL"],
        correctAnswer: 0,
        explanation: "C is often called the mother of all languages because many modern languages are based on it."
    },
    {
        question: "What is the time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
        correctAnswer: 1,
        explanation: "Binary search has O(log n) time complexity as it divides the search space in half each time."
    },
    {
        question: "Which data structure uses LIFO (Last In, First Out)?",
        options: ["Queue", "Stack", "Array", "Linked List"],
        correctAnswer: 1,
        explanation: "A stack uses LIFO principle - the last element added is the first one to be removed."
    },
    {
        question: "What does HTML stand for?",
        options: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
        correctAnswer: 0,
        explanation: "HTML stands for HyperText Markup Language, used for creating web pages."
    },
    {
        question: "Which sorting algorithm has the best average case time complexity?",
        options: ["Bubble Sort", "Quick Sort", "Insertion Sort", "Selection Sort"],
        correctAnswer: 1,
        explanation: "Quick Sort has an average time complexity of O(n log n), which is optimal for comparison-based sorting."
    },
    {
        question: "What is the purpose of an IP address?",
        options: ["To identify websites", "To identify devices on a network", "To store data", "To run programs"],
        correctAnswer: 1,
        explanation: "An IP address uniquely identifies devices connected to a network."
    },
    {
        question: "Which of these is NOT a programming paradigm?",
        options: ["Object-Oriented", "Functional", "Procedural", "Algorithmic"],
        correctAnswer: 3,
        explanation: "Algorithmic is not a programming paradigm; the main paradigms are procedural, object-oriented, and functional."
    },
    {
        question: "What does SQL stand for?",
        options: ["Simple Query Language", "Structured Query Language", "System Query Language", "Standard Query Language"],
        correctAnswer: 1,
        explanation: "SQL stands for Structured Query Language, used for managing relational databases."
    },
    {
        question: "Which data structure is used for implementing recursion?",
        options: ["Queue", "Stack", "Array", "Tree"],
        correctAnswer: 1,
        explanation: "Recursion uses the call stack to keep track of function calls."
    },
    {
        question: "What is the main difference between HTTP and HTTPS?",
        options: ["Speed", "Security", "Format", "Language"],
        correctAnswer: 1,
        explanation: "HTTPS is the secure version of HTTP, using SSL/TLS encryption."
    },
    {
        question: "Which algorithm is used for finding the shortest path in a graph?",
        options: ["Dijkstra's Algorithm", "Binary Search", "Quick Sort", "Merge Sort"],
        correctAnswer: 0,
        explanation: "Dijkstra's algorithm finds the shortest path between nodes in a graph."
    },
    {
        question: "What is a 'bug' in programming?",
        options: ["A feature", "An error or flaw", "A type of loop", "A data structure"],
        correctAnswer: 1,
        explanation: "A bug is an error, flaw, or fault in a computer program that causes it to produce incorrect results."
    },
    {
        question: "Which of these is a NoSQL database?",
        options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
        correctAnswer: 2,
        explanation: "MongoDB is a NoSQL database that stores data in JSON-like documents."
    },
    {
        question: "What does API stand for?",
        options: ["Application Programming Interface", "Advanced Programming Interface", "Automated Program Integration", "Application Process Interface"],
        correctAnswer: 0,
        explanation: "API stands for Application Programming Interface, a set of rules for accessing a software application."
    },
    {
        question: "Which programming language is primarily used for web development on the client side?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correctAnswer: 2,
        explanation: "JavaScript is the primary language for client-side web development."
    },
    {
        question: "What is the purpose of version control systems like Git?",
        options: ["To write code", "To track changes in code", "To compile programs", "To debug code"],
        correctAnswer: 1,
        explanation: "Version control systems track changes to code over time and allow collaboration."
    },
    {
        question: "Which of these is NOT a type of computer network?",
        options: ["LAN", "WAN", "MAN", "CAN"],
        correctAnswer: 3,
        explanation: "CAN stands for Controller Area Network, not a general computer network type. LAN, WAN, MAN are standard."
    },
    {
        question: "What is machine learning?",
        options: ["A type of computer hardware", "A programming language", "A subset of AI that learns from data", "A database system"],
        correctAnswer: 2,
        explanation: "Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience."
    },
    {
        question: "Which data structure is best for implementing a priority queue?",
        options: ["Array", "Linked List", "Heap", "Stack"],
        correctAnswer: 2,
        explanation: "A heap is commonly used to implement priority queues efficiently."
    },
    {
        question: "What is the purpose of a constructor in object-oriented programming?",
        options: ["To destroy objects", "To initialize object properties", "To compare objects", "To print objects"],
        correctAnswer: 1,
        explanation: "A constructor initializes the properties of an object when it is created."
    },
    {
        question: "Which of these is NOT a valid HTTP status code?",
        options: ["200 OK", "404 Not Found", "500 Internal Server Error", "600 Super Error"],
        correctAnswer: 3,
        explanation: "HTTP status codes range from 100-599. 600 is not a valid status code."
    },
    {
        question: "What does the 'finally' block do in exception handling?",
        options: ["Handles exceptions", "Catches exceptions", "Executes regardless of exceptions", "Throws exceptions"],
        correctAnswer: 2,
        explanation: "The finally block executes regardless of whether an exception was thrown or caught."
    },
    {
        question: "Which algorithm is used to find the shortest path in a weighted graph?",
        options: ["Breadth-First Search", "Depth-First Search", "Dijkstra's Algorithm", "Binary Search"],
        correctAnswer: 2,
        explanation: "Dijkstra's algorithm finds the shortest path between nodes in a weighted graph."
    },
    {
        question: "What is the main advantage of using a database management system?",
        options: ["Faster processing", "Data organization and retrieval", "Better graphics", "Easier coding"],
        correctAnswer: 1,
        explanation: "DBMS provides organized storage, retrieval, and management of data."
    },
    {
        question: "Which of these is a relational database?",
        options: ["MongoDB", "Cassandra", "MySQL", "Redis"],
        correctAnswer: 2,
        explanation: "MySQL is a relational database that uses SQL for data management."
    },
    {
        question: "What is the purpose of the 'git commit' command?",
        options: ["To upload code to GitHub", "To save changes to local repository", "To create a new branch", "To merge branches"],
        correctAnswer: 1,
        explanation: "git commit saves staged changes to the local repository with a commit message."
    },
    {
        question: "Which programming paradigm emphasizes immutability?",
        options: ["Procedural", "Object-Oriented", "Functional", "Structured"],
        correctAnswer: 2,
        explanation: "Functional programming emphasizes immutability and pure functions."
    },
    {
        question: "What is a deadlock in operating systems?",
        options: ["A system crash", "A situation where processes wait indefinitely", "A memory leak", "A network failure"],
        correctAnswer: 1,
        explanation: "A deadlock occurs when processes are waiting for resources held by each other."
    },
    {
        question: "Which data type is used to store true/false values?",
        options: ["int", "string", "boolean", "float"],
        correctAnswer: 2,
        explanation: "Boolean data type stores true or false values."
    },
    {
        question: "What does the acronym 'CRUD' stand for in database operations?",
        options: ["Create, Read, Update, Delete", "Copy, Run, Update, Debug", "Compile, Run, Upload, Deploy", "Check, Repair, Update, Delete"],
        correctAnswer: 0,
        explanation: "CRUD stands for Create, Read, Update, Delete - the basic database operations."
    },
    {
        question: "Which sorting algorithm has the worst case time complexity of O(n²)?",
        options: ["Merge Sort", "Quick Sort", "Bubble Sort", "Heap Sort"],
        correctAnswer: 2,
        explanation: "Bubble Sort has O(n²) time complexity in the worst case."
    },
    {
        question: "What is the purpose of a firewall in network security?",
        options: ["To speed up internet", "To block unauthorized access", "To store passwords", "To compress data"],
        correctAnswer: 1,
        explanation: "A firewall monitors and controls incoming and outgoing network traffic."
    },
    {
        question: "Which of these is a markup language?",
        options: ["Python", "JavaScript", "HTML", "Java"],
        correctAnswer: 2,
        explanation: "HTML (HyperText Markup Language) is used for creating web pages."
    },
    {
        question: "What is recursion in programming?",
        options: ["Repeating code", "A function calling itself", "Looping through arrays", "Error handling"],
        correctAnswer: 1,
        explanation: "Recursion is when a function calls itself to solve a problem."
    },
    {
        question: "Which protocol is used for secure web communication?",
        options: ["HTTP", "FTP", "HTTPS", "SMTP"],
        correctAnswer: 2,
        explanation: "HTTPS (HyperText Transfer Protocol Secure) uses SSL/TLS encryption."
    },
    {
        question: "What is the purpose of the 'break' statement in loops?",
        options: ["To continue the loop", "To exit the loop", "To restart the loop", "To pause the loop"],
        correctAnswer: 1,
        explanation: "The break statement exits the current loop or switch statement."
    },
    {
        question: "Which of these is a NoSQL database type?",
        options: ["Document store", "Hierarchical", "Network", "Relational"],
        correctAnswer: 0,
        explanation: "Document store is a type of NoSQL database that stores data in JSON-like documents."
    },
    {
        question: "What is the time complexity of accessing an element in an array?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        correctAnswer: 2,
        explanation: "Array access by index is O(1) - constant time complexity."
    }
];

// User Management
let users = JSON.parse(localStorage.getItem('quizUsers')) || [];
let currentUser = null;
let quizResults = JSON.parse(localStorage.getItem('quizResults')) || [];

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let timer = null;
let timeLeft = 15;
let totalTimeTaken = 0;
let isAnswered = false;
let selectedQuestions = []; 

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const signupScreen = document.getElementById('signup-screen');
const forgotPasswordScreen = document.getElementById('forgot-password-screen');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const forgotPasswordForm = document.getElementById('forgot-password-form');
const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');
const forgotPasswordLink = document.getElementById('forgot-password');
const backToLoginLink = document.getElementById('back-to-login');
const logoutBtn = document.getElementById('logout-btn');
const loginError = document.getElementById('login-error');
const signupError = document.getElementById('signup-error');
const resetMessage = document.getElementById('reset-message');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const timerSpan = document.getElementById('timer');
const progressFill = document.getElementById('progress-fill');
const feedbackDiv = document.getElementById('feedback');
const finalScoreSpan = document.getElementById('final-score');
const correctCountSpan = document.getElementById('correct-count');
const wrongCountSpan = document.getElementById('wrong-count');
const timeTakenSpan = document.getElementById('time-taken');
const resultMessage = document.getElementById('result-message');

// Authentication Functions
function showLogin() {
    loginScreen.classList.remove('hidden');
    signupScreen.classList.add('hidden');
    forgotPasswordScreen.classList.add('hidden');
    startScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    loginError.classList.add('hidden');
    signupError.classList.add('hidden');
    resetMessage.classList.add('hidden');
}

function showSignup() {
    signupScreen.classList.remove('hidden');
    loginScreen.classList.add('hidden');
    forgotPasswordScreen.classList.add('hidden');
    startScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    loginError.classList.add('hidden');
    signupError.classList.add('hidden');
    resetMessage.classList.add('hidden');
}

function showForgotPassword() {
    forgotPasswordScreen.classList.remove('hidden');
    loginScreen.classList.add('hidden');
    signupScreen.classList.add('hidden');
    startScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    loginError.classList.add('hidden');
    signupError.classList.add('hidden');
    resetMessage.classList.add('hidden');
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        showStartScreen();
    } else {
        loginError.textContent = 'Invalid email or password';
        loginError.classList.remove('hidden');
    }
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;

    // Check if email already exists
    if (users.some(u => u.email === email)) {
        signupError.textContent = 'Email already exists. Please use a different email or try logging in.';
        signupError.classList.remove('hidden');
        return;
    }

    // Check password match
    if (password !== confirmPassword) {
        signupError.textContent = 'Passwords do not match';
        signupError.classList.remove('hidden');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        password
    };
    users.push(newUser);
    localStorage.setItem('quizUsers', JSON.stringify(users));
    currentUser = newUser;
    showStartScreen();
}

function handleForgotPassword(e) {
    e.preventDefault();
    const email = document.getElementById('reset-email').value;

    const user = users.find(u => u.email === email);
    if (user) {
        resetMessage.textContent = `Your password is: ${user.password}\n\nPlease save this information securely.`;
        resetMessage.className = 'message success';
        resetMessage.classList.remove('hidden');
    } else {
        resetMessage.textContent = 'Email not found. Please check your email address or sign up for a new account.';
        resetMessage.className = 'message error';
        resetMessage.classList.remove('hidden');
    }
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    showLogin();
}

function showStartScreen() {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    startScreen.classList.remove('hidden');
    loginScreen.classList.add('hidden');
    signupScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
}

// Initialize Quiz
function init() {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showStartScreen();
    } else {
        showLogin();
    }

    totalQuestionsSpan.textContent = 20;

    // Authentication event listeners
    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);
    forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    showSignupLink.addEventListener('click', showSignup);
    showLoginLink.addEventListener('click', showLogin);
    forgotPasswordLink.addEventListener('click', showForgotPassword);
    backToLoginLink.addEventListener('click', showLogin);
    logoutBtn.addEventListener('click', handleLogout);

    // Quiz event listeners
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
}

// Shuffle array function
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Start Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    totalTimeTaken = 0;
    isAnswered = false;

    // Randomly select 20 questions from the pool
    selectedQuestions = shuffleArray(questions).slice(0, 20);

    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');

    showQuestion();
}

// Show Current Question
function showQuestion() {
    isAnswered = false;
    const question = selectedQuestions[currentQuestionIndex];
    
    // Update question text
    questionText.textContent = question.question;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / 20) * 100;
    progressFill.style.width = `${progress}%`;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    feedbackDiv.classList.add('hidden');
    nextBtn.classList.add('hidden');
    
    // Create option buttons
    const letters = ['A', 'B', 'C', 'D'];
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.innerHTML = `
            <span class="option-letter">${letters[index]}</span>
            ${option}
        `;
        button.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });
    
    // Start timer
    startTimer();
}

// Start Timer
function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    timerSpan.textContent = timeLeft;
    timerSpan.classList.remove('warning');
    
    timer = setInterval(() => {
        timeLeft--;
        timerSpan.textContent = timeLeft;
        totalTimeTaken++;
        
        if (timeLeft <= 5) {
            timerSpan.classList.add('warning');
        }
        
        if (timeLeft === 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
}

// Handle Timeout
function handleTimeout() {
    isAnswered = true;
    disableOptions();
    showCorrectAnswer();
    
    const options = document.querySelectorAll('.option');
    options[questions[currentQuestionIndex].correctAnswer].classList.add('correct');
    
    showFeedback(false, `Time's up! ${questions[currentQuestionIndex].explanation}`);
    nextBtn.classList.remove('hidden');
}

// Select Answer
function selectAnswer(selectedIndex) {
    if (isAnswered) return;
    
    isAnswered = true;
    clearInterval(timer);
    
    const question = selectedQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');

    disableOptions();

    if (selectedIndex === question.correctAnswer) {
        score++;
        options[selectedIndex].classList.add('correct');
        showFeedback(true, `Correct! ${question.explanation}`);
    } else {
        options[selectedIndex].classList.add('incorrect');
        options[question.correctAnswer].classList.add('correct');
        showFeedback(false, `Wrong! ${question.explanation}`);
    }
    
    nextBtn.classList.remove('hidden');
}

// Disable All Options
function disableOptions() {
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.classList.add('disabled');
        option.removeEventListener('click', selectAnswer);
    });
}

// Show Correct Answer
function showCorrectAnswer() {
    const question = selectedQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    options[question.correctAnswer].classList.add('correct');
}

// Show Feedback
function showFeedback(isCorrect, message) {
    feedbackDiv.textContent = message;
    feedbackDiv.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
}

// Next Question
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < 20) {
        showQuestion();
    } else {
        showResults();
    }
}

// Show Results
function showResults() {
    clearInterval(timer);
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    // Update final score
    finalScoreSpan.textContent = score;
    correctCountSpan.textContent = score;
    wrongCountSpan.textContent = 20 - score;
    timeTakenSpan.textContent = totalTimeTaken;

    // Calculate percentage
    const percentage = (score / 20) * 100;

    // Set result message based on score
    if (percentage >= 80) {
        resultMessage.textContent = "Excellent! You're a quiz master! 🌟";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good job! Keep learning! 👍";
    } else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! Room for improvement. 📚";
    } else {
        resultMessage.textContent = "Keep practicing! You can do better! 💪";
    }

    // Save quiz result for admin
    const result = {
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        score: score,
        totalQuestions: 20,
        percentage: percentage,
        timeTaken: totalTimeTaken,
        date: new Date().toISOString()
    };
    quizResults.push(result);
    localStorage.setItem('quizResults', JSON.stringify(quizResults));
}

// Restart Quiz
function restartQuiz() {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    
    // Reset all state
    currentQuestionIndex = 0;
    score = 0;
    totalTimeTaken = 0;
    isAnswered = false;
    timeLeft = 15;
    
    clearInterval(timer);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);

