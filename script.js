// Получаем контейнер приложения
const appContainer = document.getElementById('app');

// Трекеры состояний
let stage = 1; // Текущий этап
let correctCount = 0; // Количество правильно подобранных пар

// Начальное состояние
showStage(stage);

// Функция вывода начального текста этапа
function showStage(num) {
    clearAppContent();
    const h1 = document.createElement('h1');
    h1.textContent = `Этап ${num}`;
    appContainer.append(h1);

    if (stage === 1) {
        setTimeout(startFirstStage, 3000);
    } else if (stage === 2) {
        setTimeout(startSecondStage, 3000);
    } else {
        showFinalScreen();
    }
}

// Функция для выбора случайных уникальных элементов из массива
function getRandomUniqueElements(arr, count) {
    const shuffled = arr.sort(() => 0.5 - Math.random()); // Перемешиваем массив
    return shuffled.slice(0, count); // Возвращаем нужное количество первых элементов
}

// Первый этап: подбор слов
function startFirstStage() {
    const randomWords = getRandomUniqueElements(dictionary.words, 10); // Случайные 10 слов
    renderSeparateColumns(randomWords); // Показываем случайные слова
}

// Второй этап: подбор фраз
function startSecondStage() {
    const randomPhrases = getRandomUniqueElements(dictionary.phrases, 5); // Случайные 5 фраз
    renderSeparateColumns(randomPhrases); // Показываем случайные фразы
}

// Рендер двух раздельных колонок с перемешанными элементами
function renderSeparateColumns(items) {
    clearAppContent();
    const container = document.createElement('div');
    container.className = 'two-columns';

    // Разделяем слова и переводы
    const spanishWords = items.map(pair => pair[0]); // Левая колонка (испанский)
    const translations = items.map(pair => pair[1]); // Правая колонка (русский)

    // Перемешиваем правую колонку (переводы)
    shuffle(translations);

    // Создаем левую колонку
    const leftColumn = document.createElement('div');
    leftColumn.className = 'column';
    spanishWords.forEach(word => {
        const cell = createCell(word);
        leftColumn.appendChild(cell);
    });

    // Создаем правую колонку
    const rightColumn = document.createElement('div');
    rightColumn.className = 'column';
    translations.forEach(translation => {
        const cell = createCell(translation);
        rightColumn.appendChild(cell);
    });

    // Добавляем обе колонки в контейнер
    container.append(leftColumn, rightColumn);
    appContainer.append(container);
}

// Создание ячейки сетки
function createCell(text) {
    const div = document.createElement('div');
    div.className = 'cell';
    div.textContent = text;
    div.addEventListener('click', selectItem);
    return div;
}

// Выбор слова или фразы
function selectItem(e) {
    e.currentTarget.classList.toggle('highlight');
    const cells = Array.from(document.querySelectorAll('.cell.highlight'));

    if (cells.length === 2) {
        checkMatch(cells);
    }
}

// Проверка совпадения выбранной пары
function checkMatch([cell1, cell2]) {
    // Нормализация строк: удаление лишних пробелов и перевод в нижний регистр
    const normalizedFirst = cell1.textContent.trim().replace(/\s+/g, ' ').toLowerCase();
    const normalizedSecond = cell2.textContent.trim().replace(/\s+/g, ' ').toLowerCase();

    // Поиск соответствия в словаре
    const match = dictionary.phrases.find(pair =>
        (normalizedFirst === pair[0].trim().replace(/\s+/g, ' ').toLowerCase() &&
         normalizedSecond === pair[1].trim().replace(/\s+/g, ' ').toLowerCase()) ||
        (normalizedSecond === pair[0].trim().replace(/\s+/g, ' ').toLowerCase() &&
         normalizedFirst === pair[1].trim().replace(/\s+/g, ' ').toLowerCase())
    ) || dictionary.words.find(pair =>
        (normalizedFirst === pair[0].trim().replace(/\s+/g, ' ').toLowerCase() &&
         normalizedSecond === pair[1].trim().replace(/\s+/g, ' ').toLowerCase()) ||
        (normalizedSecond === pair[0].trim().replace(/\s+/g, ' ').toLowerCase() &&
         normalizedFirst === pair[1].trim().replace(/\s+/g, ' ').toLowerCase())
    );

    if (match) {
        // Правильно подобрали пару
        cell1.remove();
        cell2.remove();
        correctCount++;

        if (correctCount >= 10 && stage === 1) {
            nextStage();
        } else if (correctCount >= 5 && stage === 2) {
            nextStage();
        }
    } else {
        // Неправильно подобрали пару
        highlightError();
    }
}

// Выделение красного фона при ошибке
function highlightError() {
    appContainer.classList.add('highlight-red');
    setTimeout(() => {
        appContainer.classList.remove('highlight-red');
    }, 1000);
}

// Переход к следующему этапу
function nextStage() {
    stage++;
    correctCount = 0;
    showStage(stage);
}

// Экран завершения
function showFinalScreen() {
    clearAppContent();
    const finalDiv = document.createElement('div');
    finalDiv.textContent = 'МОЛОДЕЦ!';
    finalDiv.style.fontSize = '3rem';
    appContainer.append(finalDiv);

    setTimeout(() => {
        addButtons();
    }, 5000);
}

// Кнопки повторного старта и выхода
function addButtons() {
    const buttonsDiv = document.createElement('div');
    buttonsDiv.className = 'buttons';

    const restartBtn = document.createElement('button');
    restartBtn.textContent = 'Начать заново';
    restartBtn.addEventListener('click', resetGame);

    const exitBtn = document.createElement('button');
    exitBtn.textContent = 'Закрыть';
    exitBtn.addEventListener('click', () => window.close());

    buttonsDiv.append(restartBtn, exitBtn);
    appContainer.append(buttonsDiv);
}

// Сброс игры
function resetGame() {
    stage = 1;
    correctCount = 0;
    showStage(stage);
}

// Очистка содержимого контейнера
function clearAppContent() {
    while (appContainer.firstChild) {
        appContainer.firstChild.remove();
    }
}

// Перемешивание массива
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}