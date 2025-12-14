const emailInput = document.getElementById('emailInput');
const emailForm = document.getElementById('emailForm');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');

const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/;

function validateEmail(email) {
    return emailRegex.test(email);
}

emailInput.addEventListener('input', function() {
    const email = this.value.trim();

    this.classList.remove('valid', 'invalid');
    errorMessage.classList.remove('show');
    successMessage.classList.remove('show');

    if (email !== '') {
        if (validateEmail(email)) {
            this.classList.add('valid');
            successMessage.classList.add('show');
        } else {
            this.classList.add('invalid');
            errorMessage.classList.add('show');
        }
    }
});

emailForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (email === '') {
        alert('⚠️ Пожалуйста, введите email!');
        return;
    }

    if (validateEmail(email)) {
        alert(`✅ Отлично! Email "${email}" валиден и может быть использован.`);
    } else {
        alert('❌ Email невалиден. Проверьте формат и попробуйте снова.');
    }
});



const movingBlock = document.getElementById('movingBlock');
const animationContainer = document.getElementById('animationContainer');
const animationStatus = document.getElementById('animationStatus');

let currentX = 0;
let currentY = 0;
let isAnimating = false;
let animationId = null;

let direction = 0;
const directionNames = ['Вправо →', 'Вниз ↓', 'Влево ←', 'Вверх ↑'];

function moveBlock(x, y, dir) {
    const maxX = animationContainer.offsetWidth - movingBlock.offsetWidth;
    const maxY = animationContainer.offsetHeight - movingBlock.offsetHeight;
    const step = 2;

    let newX = x;
    let newY = y;
    let newDir = dir;

    switch (dir) {
        case 0:
            newX = x + step;
            if (newX >= maxX) {
                newX = maxX;
                newDir = 1;
            }
            break;

        case 1:
            newY = y + step;
            if (newY >= maxY) {
                newY = maxY;
                newDir = 2;
            }
            break;

        case 2:
            newX = x - step;
            if (newX <= 0) {
                newX = 0;
                newDir = 3;
            }
            break;

        case 3:
            newY = y - step;
            if (newY <= 0) {
                newY = 0;
                movingBlock.style.left = '0px';
                movingBlock.style.top = '0px';
                isAnimating = false;
                currentX = 0;
                currentY = 0;
                direction = 0;
                updateAnimationStatus('Завершено! Полный круг пройден 🎉', 0, 0, 0);
                return;
            }
            break;
    }

    movingBlock.style.left = newX + 'px';
    movingBlock.style.top = newY + 'px';

    currentX = newX;
    currentY = newY;
    direction = newDir;

    updateAnimationStatus('Движение...', newX, newY, newDir);

    animationId = setTimeout(() => {
        moveBlock(newX, newY, newDir);
    }, 10);
}

function startAnimation() {
    if (isAnimating) {
        alert('⚠️ Анимация уже запущена!');
        return;
    }

    isAnimating = true;
    updateAnimationStatus('Запуск...', currentX, currentY, direction);

    setTimeout(() => {
        moveBlock(currentX, currentY, direction);
    }, 300);
}

function resetAnimation() {
    if (animationId) {
        clearTimeout(animationId);
    }

    isAnimating = false;
    currentX = 0;
    currentY = 0;
    direction = 0;
    movingBlock.style.left = '0px';
    movingBlock.style.top = '0px';
    updateAnimationStatus('Готов к запуску', 0, 0, 0);
}

function updateAnimationStatus(status, x, y, dir) {
    animationStatus.innerHTML = `
        <p><strong>Статус:</strong> ${status}</p>
        <p><strong>Позиция:</strong> X: ${Math.round(x)}px, Y: ${Math.round(y)}px</p>
        <p><strong>Направление:</strong> ${directionNames[dir]}</p>
    `;
}



const stopwatchDisplay = document.getElementById('stopwatchDisplay');
const stopwatchStatus = document.getElementById('stopwatchStatus');

let counter = 0;
let isRunning = false;
let intervalId = null;

function startStopwatch() {
    if (isRunning) {
        alert('⚠️ Секундомер уже запущен!');
        return;
    }

    isRunning = true;
    updateStopwatchStatus('Запущен ▶️');

    intervalId = setInterval(() => {
        counter++;
        stopwatchDisplay.textContent = counter;
    }, 1000);
}

function stopStopwatch() {
    if (!isRunning) {
        alert('⚠️ Секундомер не запущен!');
        return;
    }

    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;
    updateStopwatchStatus('Остановлен ⏸️');
}

function resetStopwatch() {
    if (isRunning) {
        clearInterval(intervalId);
        intervalId = null;
        isRunning = false;
    }

    counter = 0;
    stopwatchDisplay.textContent = counter;
    updateStopwatchStatus('Сброшен 🔄');
}

function updateStopwatchStatus(status) {
    stopwatchStatus.innerHTML = `
        <p><strong>Статус:</strong> ${status}</p>
    `;
}



const cardDisplay = document.getElementById('cardDisplay');
const cardNumber = document.getElementById('cardNumber');
const postsInfo = document.getElementById('postsInfo');

let currentCardId = 1;
const MAX_CARDS = 200;

function fetchCard(id) {
    cardDisplay.innerHTML = '<div class="loading">Загрузка...</div>';

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP Error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            displayCard(data);
        })
        .catch(error => {
            console.error('Ошибка загрузки карточки:', error);
            cardDisplay.innerHTML = '<div class="loading" style="color: #ff6b6b;">Ошибка загрузки</div>';
        });
}

function displayCard(card) {
    cardDisplay.innerHTML = `
        <div class="card-content">
            <div class="card-title">${card.title}</div>
            <div class="card-body">${card.body}</div>
            <div class="card-id">ID: ${card.id} | User ID: ${card.userId}</div>
        </div>
    `;
    cardNumber.textContent = `Card: ${card.id}`;
}

function nextCard() {
    currentCardId++;
    if (currentCardId > MAX_CARDS) {
        currentCardId = 1;
    }
    fetchCard(currentCardId);
}

function prevCard() {
    currentCardId--;
    if (currentCardId < 1) {
        currentCardId = MAX_CARDS;
    }
    fetchCard(currentCardId);
}

function loadPosts() {
    postsInfo.innerHTML = '<p style="color: #667eea;">⏳ Загрузка постов...</p>';

    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP Error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(posts => {
            console.log('=== POSTS DATA ===');
            console.log('Всего постов:', posts.length);
            console.log('Все посты:', posts);
            console.log('');
            console.log('Первые 5 постов:');
            posts.slice(0, 5).forEach(post => {
                console.log(`Post ${post.id}:`, post.title);
            });
            console.log('==================');

            postsInfo.innerHTML = `<p style="color: green;">✅ Загружено ${posts.length} постов! Проверьте консоль (F12)</p>`;
        })
        .catch(error => {
            console.error('Ошибка загрузки постов:', error);
            postsInfo.innerHTML = '<p style="color: red;">❌ Ошибка загрузки постов</p>';
        });
}

const somInput = document.getElementById('somInput');
const usdInput = document.getElementById('usdInput');
const eurInput = document.getElementById('eurInput');

const USD_TO_SOM = 87.5;
const EUR_TO_SOM = 95.2;
const EUR_TO_USD = 1.088;

somInput.addEventListener('input', function() {
    const somValue = parseFloat(this.value) || 0;
    usdInput.value = (somValue / USD_TO_SOM).toFixed(2);
    eurInput.value = (somValue / EUR_TO_SOM).toFixed(2);
});

usdInput.addEventListener('input', function() {
    const usdValue = parseFloat(this.value) || 0;
    somInput.value = (usdValue * USD_TO_SOM).toFixed(2);
    eurInput.value = (usdValue * EUR_TO_USD).toFixed(2);
});

eurInput.addEventListener('input', function() {
    const eurValue = parseFloat(this.value) || 0;
    somInput.value = (eurValue * EUR_TO_SOM).toFixed(2);
    usdInput.value = (eurValue / EUR_TO_USD).toFixed(2);
});

const charactersGrid = document.getElementById('charactersGrid');
const bioInfo = document.getElementById('bioInfo');

function loadCharacters() {
    fetch('characters.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP Error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            displayCharacters(data);
        })
        .catch(error => {
            console.error('Ошибка загрузки персонажей:', error);
            charactersGrid.innerHTML = '<p style="color: red;">Ошибка загрузки данных. Проверьте консоль.</p>';
        });
}

function displayCharacters(characters) {
    charactersGrid.innerHTML = '';

    characters.forEach(character => {
        const card = document.createElement('div');
        card.className = 'character-card';

        card.innerHTML = `
            <img src="${character.person_photo}" alt="${character.name}" class="character-photo">
            <div class="character-info">
                <div class="character-name">${character.name}</div>
                <div class="character-age">Возраст: ${character.age} лет</div>
                <div class="character-bio">${character.bio}</div>
            </div>
        `;

        charactersGrid.appendChild(card);
    });
}

function loadBio() {
    const xhr = new XMLHttpRequest();

    xhr.open('GET', 'bio.json', true);

    xhr.onload = function() {
        if (xhr.status === 200) {
            const bioData = JSON.parse(xhr.responseText);
            console.log('=== BIO ИНФОРМАЦИЯ ===');
            console.log('Имя:', bioData.name);
            console.log('Возраст:', bioData.age);
            console.log('Профессия:', bioData.profession);
            console.log('Город:', bioData.city);
            console.log('Увлечения:', bioData.hobbies);
            console.log('О себе:', bioData.about);
            console.log('======================');

            bioInfo.innerHTML = '<p style="color: green;">✅ Данные загружены! Проверьте консоль браузера (F12)</p>';
        } else {
            console.error('Ошибка загрузки bio.json. Status:', xhr.status);
            bioInfo.innerHTML = '<p style="color: red;">❌ Ошибка загрузки данных</p>';
        }
    };

    xhr.onerror = function() {
        console.error('Ошибка сети при загрузке bio.json');
        bioInfo.innerHTML = '<p style="color: red;">❌ Ошибка сети</p>';
    };

    xhr.send();
}

window.addEventListener('load', () => {
    resetAnimation();
    updateStopwatchStatus('Остановлен');
    fetchCard(currentCardId);
});

window.addEventListener('resize', () => {
    if (!isAnimating) {
        const maxX = animationContainer.offsetWidth - movingBlock.offsetWidth;
        const maxY = animationContainer.offsetHeight - movingBlock.offsetHeight;

        if (currentX > maxX) currentX = maxX;
        if (currentY > maxY) currentY = maxY;

        movingBlock.style.left = currentX + 'px';
        movingBlock.style.top = currentY + 'px';
    }
});