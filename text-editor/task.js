document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');

    // Создаём кнопку очистки
    const clearButton = document.createElement('button');
    clearButton.textContent = 'Очистить содержимое';
    clearButton.classList.add('clear-button');
    // Добавляем кнопку после textarea
    editor.insertAdjacentElement('afterend', clearButton);

    // Загружаем сохранённый текст из localStorage
    const savedText = localStorage.getItem('editorContent');
    if (savedText !== null) {
        editor.value = savedText;
    }

    // Сохраняем текст при любом изменении в редакторе
    editor.addEventListener('input', () => {
        localStorage.setItem('editorContent', editor.value);
    });

    // Обработчик кнопки очистки
    clearButton.addEventListener('click', () => {
        editor.value = '';
        localStorage.removeItem('editorContent'); // или setItem('editorContent', '')
    });
});