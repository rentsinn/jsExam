
document.addEventListener('DOMContentLoaded', () => {

    // Проверяем, что это действительно страница теста (есть таймер)
    const timerEl = document.getElementById('timer');
    if (!timerEl) {
        return;
    }

    // Узнаём, какой тест должен сейчас быть запущен
    const testName = localStorage.getItem('currentTest') || 'animals';
    const test = testsData[testName];

    let currentQuestion = 0;
    let score = 0;
    let timeLeft = 10;
    let timerInterval;
    const totalQuestions = test.questions.length;

    // Находим элементы на странице
    const testHeader = document.getElementById('test-header');
    const progressFill = document.getElementById('progress-fill');
    const questionContainer = document.getElementById('question-container');
    const results = document.getElementById('results');
    const questionText = document.getElementById('question-text');
    const optionsEl = document.getElementById('options');
    const exitBtn = document.getElementById('exit-btn');

    // Кнопка выхода в меню
    if (exitBtn) {
        exitBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    // Запускаем таймер обратного отсчёта
    function startTimer() {
        timerInterval = setInterval(() => {
            timeLeft--;
            timerEl.textContent = timeLeft;
            if (timeLeft <= 0) {
                nextQuestion();
            }
        }, 1000);
    }

    // Обновление полоски прогресса
    function updateProgress() {
        const progress = (currentQuestion / totalQuestions) * 100;
        if (progressFill) {
            progressFill.style.width = progress + '%';
        }
    }

    // Показать текущий вопрос и варианты ответов
    function showQuestion() {
        if (!questionText || !optionsEl) return;

        const q = test.questions[currentQuestion];
        questionText.textContent = q.question;
        optionsEl.innerHTML = '';

        q.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option;
            btn.addEventListener('click', () => {
                if (index === q.correct) {
                    score++;
                }
                nextQuestion();
            });
            optionsEl.appendChild(btn);
        });

        updateProgress();
    }

    // Переход к следующему вопросу или показ результатов
    function nextQuestion() {
        if (timerInterval) {
            clearInterval(timerInterval);
        }
        currentQuestion++;

        if (currentQuestion < totalQuestions) {
            timeLeft = 10;
            timerEl.textContent = timeLeft;
            showQuestion();
            startTimer();
        } else {
            if (progressFill) {
                progressFill.style.width = '100%';
            }
            showResults();
        }
    }

    // Показ экрана с результатами
    function showResults() {
        if (testHeader) testHeader.style.display = 'none';
        if (questionContainer) questionContainer.style.display = 'none';
        if (results) results.style.display = 'flex';

        const percentage = Math.round((score / totalQuestions) * 100);
        const scoreText = document.getElementById('score-text');
        if (scoreText) {
            scoreText.innerHTML = `Твое количество баллов ${score}/${totalQuestions} (${percentage}%)`;
        }

        saveProgress(testName, percentage);

        const backBtn = document.getElementById('back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.location.href = 'index.html';
            });
        }
    }

    // Сохранить прогресс конкретного теста
    function saveProgress(testName, percentage) {
        localStorage.setItem(`test_${testName}_progress`, percentage);
    }

    // Старт теста
    startTimer();
    showQuestion();
});
