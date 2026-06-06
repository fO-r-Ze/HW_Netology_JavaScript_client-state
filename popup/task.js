document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('subscribe-modal');
    const closeButton = modal.querySelector('.modal__close');

    // ----- Работа с cookie -----
    function getCookie(name) {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
        return null;
    }

    function setCookie(name, value, days) {
        const expires = new Date();
        expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
        document.cookie = `${name}=${encodeURIComponent(value)}; path=/; expires=${expires.toUTCString()}; SameSite=Lax`;
    }

    function eraseCookie(name) {
        document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
    }

    // ----- Проверка состояния (cookie приоритет, затем localStorage) -----
    let isClosed = getCookie('modal_closed') === 'true';
    if (!isClosed) {
        isClosed = localStorage.getItem('modal_closed') === 'true';
    }

    if (!isClosed) {
        modal.classList.add('modal_active');
    }

    // ----- Закрытие окна -----
    closeButton.addEventListener('click', () => {
        modal.classList.remove('modal_active');
        setCookie('modal_closed', 'true', 365);
        localStorage.setItem('modal_closed', 'true');
    });

    // ----- Кнопка сброса (очистка cookie и localStorage) -----
    const resetButton = document.createElement('button');
    resetButton.textContent = 'Сбросить (очистить cookie и localStorage)';
    resetButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 10000;
        padding: 10px 15px;
        background: #f44336;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-family: Arial, sans-serif;
        font-size: 14px;
    `;
    resetButton.addEventListener('click', () => {
        eraseCookie('modal_closed');
        localStorage.removeItem('modal_closed');
        alert('Cookie и localStorage очищены. Перезагрузите страницу, чтобы увидеть окно снова.');
        // При желании раскомментировать строку ниже для автоматической перезагрузки
        // location.reload();
    });
    document.body.appendChild(resetButton);
});