const emailInput = document.getElementById('emailInput');
const emailForm = document.getElementById('emailForm');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');


const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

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

let currentPosition = 0;
let isAnimating = false;
let animationId = null;


function moveBlock(position) {
    // Получаем максимально возможную позицию
    const maxPosition = animationContainer.offsetWidth - movingBlock.offsetWidth;

    if (position >= maxPosition) {
        movingBlock.style.left = maxPosition + 'px';
        isAnimating = false;
        updateStatus('Завершено! 🎉', maxPosition);
        return;
    }

    movingBlock.style.left = position + 'px';
    currentPosition = position;
    updateStatus('Движение...', position);

    animationId = setTimeout(() => {
        moveBlock(position + 2);
    }, 10);
}


function startAnimation() {
    if (isAnimating) {
        alert('⚠️ Анимация уже запущена!');
        return;
    }

    isAnimating = true;
    updateStatus('Запуск...', currentPosition);


    setTimeout(() => {
        moveBlock(currentPosition);
    }, 300);
}



function resetAnimation() {
    if (animationId) {
        clearTimeout(animationId);
    }


    isAnimating = false;
    currentPosition = 0;
    movingBlock.style.left = '0px';
    updateStatus('Готов к запуску', 0);
}


function updateStatus(status, position) {
    animationStatus.innerHTML = `
        <p><strong>Статус:</strong> ${status}</p>
        <p><strong>Позиция:</strong> ${Math.round(position)}px</p>
    `;
}


window.addEventListener('load', () => {
    resetAnimation();
});

window.addEventListener('resize', () => {
    if (!isAnimating) {
        resetAnimation();
    }
});