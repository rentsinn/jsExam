
document.addEventListener('DOMContentLoaded', () => {

    // Проверка что мы на главной странице
    const animalsProgressEl = document.getElementById('animals-progress');
    if (!animalsProgressEl) {
        return;
    }
  
    // Загрузка процентов для тестов
    function loadProgress() {
        Object.keys(testsData).forEach(testName => {
            const progress = localStorage.getItem(`test_${testName}_progress`) || 0;
            const el = document.getElementById(`${testName}-progress`);
            if (el) {
                el.textContent = progress + '%';
            }
        });
    }
    loadProgress();

    // Навешиваем обработчик клика на каждую кнопку теста
    const buttons = document.querySelectorAll('.test-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const testName = e.currentTarget.dataset.test;
            localStorage.setItem('currentTest', testName);
            window.location.href = `test-${testName}.html`;
        });
    });
});

