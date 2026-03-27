
const ADMIN_PASSWORD = 'admin123'; 

// DOM Elements
const adminLoginScreen = document.getElementById('admin-login-screen');
const adminResultsScreen = document.getElementById('admin-results-screen');
const adminLoginForm = document.getElementById('admin-login-form');
const adminLogoutBtn = document.getElementById('admin-logout-btn');
const adminLoginError = document.getElementById('admin-login-error');
const totalStudentsSpan = document.getElementById('total-students');
const totalQuizzesSpan = document.getElementById('total-quizzes');
const averageScoreSpan = document.getElementById('average-score');
const resultsBody = document.getElementById('results-body');

// Initialize Admin
function initAdmin() {
    adminLoginForm.addEventListener('submit', handleAdminLogin);
    adminLogoutBtn.addEventListener('click', handleAdminLogout);

    // Check if admin is already logged in
    const isAdminLoggedIn = localStorage.getItem('adminLoggedIn');
    if (isAdminLoggedIn) {
        showAdminResults();
    } else {
        showAdminLogin();
    }
}

// Show Admin Login
function showAdminLogin() {
    adminLoginScreen.classList.remove('hidden');
    adminResultsScreen.classList.add('hidden');
    adminLoginError.classList.add('hidden');
}

// Show Admin Results
function showAdminResults() {
    adminResultsScreen.classList.remove('hidden');
    adminLoginScreen.classList.add('hidden');
    loadResults();
}

// Handle Admin Login
function handleAdminLogin(e) {
    e.preventDefault();
    const password = document.getElementById('admin-password').value;

    if (password === ADMIN_PASSWORD) {
        localStorage.setItem('adminLoggedIn', 'true');
        showAdminResults();
    } else {
        adminLoginError.textContent = 'Invalid admin password';
        adminLoginError.classList.remove('hidden');
    }
}

// Handle Admin Logout
function handleAdminLogout() {
    localStorage.removeItem('adminLoggedIn');
    showAdminLogin();
}

// Load and Display Results
function loadResults() {
    const quizResults = JSON.parse(localStorage.getItem('quizResults')) || [];
    const users = JSON.parse(localStorage.getItem('quizUsers')) || [];

    // Calculate summary statistics
    const totalStudents = users.length;
    const totalQuizzes = quizResults.length;
    const averageScore = totalQuizzes > 0
        ? (quizResults.reduce((sum, result) => sum + result.percentage, 0) / totalQuizzes).toFixed(1)
        : 0;

    // Update summary
    totalStudentsSpan.textContent = totalStudents;
    totalQuizzesSpan.textContent = totalQuizzes;
    averageScoreSpan.textContent = `${averageScore}%`;

    // Clear existing results
    resultsBody.innerHTML = '';

    // Sort results by date (newest first)
    quizResults.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Display results
    quizResults.forEach(result => {
        const row = document.createElement('tr');

        const date = new Date(result.date).toLocaleDateString();
        const time = new Date(result.date).toLocaleTimeString();

        row.innerHTML = `
            <td>${result.userName}</td>
            <td>${result.userEmail}</td>
            <td>${result.score}/${result.totalQuestions}</td>
            <td>${result.percentage.toFixed(1)}%</td>
            <td>${result.timeTaken}s</td>
            <td>${date} ${time}</td>
        `;

        resultsBody.appendChild(row);
    });

    // Show message if no results
    if (quizResults.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = '<td colspan="6" style="text-align: center; padding: 40px;">No quiz results yet</td>';
        resultsBody.appendChild(emptyRow);
    }
}


document.addEventListener('DOMContentLoaded', initAdmin);
