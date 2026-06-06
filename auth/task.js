document.addEventListener('DOMContentLoaded', () => {
    const signinBlock = document.getElementById('signin');
    const welcomeBlock = document.getElementById('welcome');
    const userIdSpan = document.getElementById('user_id');
    const signinForm = document.getElementById('signin__form');
    const signinBtn = document.getElementById('signin__btn');

    // Функция отображения ошибки
    function showError(message) {
        // Удаляем предыдущее сообщение об ошибке, если есть
        const oldError = document.querySelector('.error-message');
        if (oldError) oldError.remove();
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = 'red';
        errorDiv.style.marginBottom = '15px';
        errorDiv.textContent = message;
        signinForm.insertBefore(errorDiv, signinBtn.parentElement);
    }

    // Функция очистки полей формы
    function clearForm() {
        signinForm.reset();
    }

    // Функция входа: скрыть форму, показать приветствие
    function loginSuccess(userId) {
        localStorage.setItem('user_id', userId);
        userIdSpan.textContent = userId;
        signinBlock.classList.remove('signin_active');
        welcomeBlock.classList.add('welcome_active');
        // Добавляем кнопку выхода, если её ещё нет
        if (!document.getElementById('logout-btn')) {
            const logoutBtn = document.createElement('button');
            logoutBtn.id = 'logout-btn';
            logoutBtn.className = 'btn';
            logoutBtn.textContent = 'Выйти';
            logoutBtn.style.marginTop = '20px';
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('user_id');
                welcomeBlock.classList.remove('welcome_active');
                signinBlock.classList.add('signin_active');
                clearForm();
            });
            welcomeBlock.appendChild(logoutBtn);
        }
    }

    // Функция выхода (если уже залогинены)
    function logout() {
        localStorage.removeItem('user_id');
        welcomeBlock.classList.remove('welcome_active');
        signinBlock.classList.add('signin_active');
        clearForm();
    }

    // Проверка сохранённого пользователя при загрузке
    const savedUserId = localStorage.getItem('user_id');
    if (savedUserId) {
        userIdSpan.textContent = savedUserId;
        signinBlock.classList.remove('signin_active');
        welcomeBlock.classList.add('welcome_active');
        // Добавляем кнопку выхода, если её нет (при загрузке из localStorage)
        if (!document.getElementById('logout-btn')) {
            const logoutBtn = document.createElement('button');
            logoutBtn.id = 'logout-btn';
            logoutBtn.className = 'btn';
            logoutBtn.textContent = 'Выйти';
            logoutBtn.style.marginTop = '20px';
            logoutBtn.addEventListener('click', logout);
            welcomeBlock.appendChild(logoutBtn);
        }
    }

    // Обработчик отправки формы
    signinBtn.addEventListener('click', async (e) => {
        e.preventDefault();

        // Собираем данные формы
        const formData = new FormData(signinForm);
        const login = formData.get('login');
        const password = formData.get('password');

        // Простая валидация
        if (!login || !password) {
            showError('Заполните оба поля');
            return;
        }

        try {
            const response = await fetch('https://students.netoservices.ru/nestjs-backend/auth', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            if (data.success) {
                loginSuccess(data.user_id);
                clearForm();
            } else {
                showError('Неверный логин/пароль');
            }
        } catch (err) {
            showError('Ошибка сети. Попробуйте позже.');
        }
    });

    // Обработка отправки формы по Enter (через событие submit)
    signinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        signinBtn.click(); // искусственно вызываем клик по кнопке
    });
});