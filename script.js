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
    if (email === '') { alert('⚠️ Пожалуйста, введите email!'); return; }
    if (validateEmail(email)) { alert(`✅ Отлично! Email "${email}" валиден и может быть использован.`); }
    else { alert('❌ Email невалиден. Проверьте формат и попробуйте снова.'); }
});

const movingBlock = document.getElementById('movingBlock');
const animationContainer = document.getElementById('animationContainer');
const animationStatus = document.getElementById('animationStatus');

let currentX = 0, currentY = 0, isAnimating = false, animationId = null;
let direction = 0;
const directionNames = ['Вправо →', 'Вниз ↓', 'Влево ←', 'Вверх ↑'];

function moveBlock(x, y, dir) {
    const maxX = animationContainer.offsetWidth - movingBlock.offsetWidth;
    const maxY = animationContainer.offsetHeight - movingBlock.offsetHeight;
    const step = 2;

    let newX = x, newY = y, newDir = dir;

    switch(dir) {
        case 0: newX+=step; if(newX>=maxX){newX=maxX; newDir=1;} break;
        case 1: newY+=step; if(newY>=maxY){newY=maxY; newDir=2;} break;
        case 2: newX-=step; if(newX<=0){newX=0; newDir=3;} break;
        case 3: newY-=step; if(newY<=0){newY=0; movingBlock.style.left='0px'; movingBlock.style.top='0px'; isAnimating=false; currentX=0; currentY=0; direction=0; updateAnimationStatus('Завершено! Полный круг 🎉',0,0,0); return;}
    }

    movingBlock.style.left = newX + 'px';
    movingBlock.style.top = newY + 'px';
    currentX = newX; currentY = newY; direction = newDir;
    updateAnimationStatus('Движение...', newX, newY, newDir);

    animationId = setTimeout(()=>moveBlock(newX,newY,newDir),10);
}

function startAnimation() {
    if (isAnimating) { alert('⚠️ Анимация уже запущена!'); return; }
    isAnimating = true;
    updateAnimationStatus('Запуск...', currentX, currentY, direction);
    setTimeout(()=>moveBlock(currentX,currentY,direction),300);
}

function resetAnimation() {
    if(animationId){clearTimeout(animationId);}
    isAnimating=false; currentX=0; currentY=0; direction=0;
    movingBlock.style.left='0px'; movingBlock.style.top='0px';
    updateAnimationStatus('Готов к запуску',0,0,0);
}

function updateAnimationStatus(status,x,y,dir) {
    animationStatus.innerHTML = `<p><strong>Статус:</strong> ${status}</p>
                                 <p><strong>Позиция:</strong> X: ${Math.round(x)}px, Y: ${Math.round(y)}px</p>
                                 <p><strong>Направление:</strong> ${directionNames[dir]}</p>`;
}

// === Секундомер ===
const stopwatchDisplay = document.getElementById('stopwatchDisplay');
const stopwatchStatus = document.getElementById('stopwatchStatus');
let counter=0, isRunning=false, intervalId=null;

function startStopwatch(){ if(isRunning) return; isRunning=true; updateStopwatchStatus('Запущен ▶️'); intervalId=setInterval(()=>{counter++; stopwatchDisplay.textContent=counter;},1000);}
function stopStopwatch(){ if(!isRunning) return; clearInterval(intervalId); intervalId=null; isRunning=false; updateStopwatchStatus('Остановлен ⏸️');}
function resetStopwatch(){ clearInterval(intervalId); intervalId=null; isRunning=false; counter=0; stopwatchDisplay.textContent=counter; updateStopwatchStatus('Сброшен 🔄');}
function updateStopwatchStatus(status){ stopwatchStatus.innerHTML=`<p><strong>Статус:</strong> ${status}</p>`;}

// === Слайдер ===
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
function showSlide(i){ slides.forEach(s=>s.classList.remove('active')); slides[i].classList.add('active'); }
setInterval(()=>{ currentSlide=(currentSlide+1)%slides.length; showSlide(currentSlide); },5000);

// === Модальное окно ===
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
closeModal.addEventListener('click', ()=>modal.classList.remove('show'));

function scrollHandler(){
    if((window.innerHeight + window.scrollY) >= document.body.offsetHeight){
        modal.classList.add('show');
        window.removeEventListener('scroll',scrollHandler);
    }
}

window.addEventListener('scroll', scrollHandler);
setTimeout(()=>{ modal.classList.add('show'); },10000);

// === Инициализация ===
window.addEventListener('load', ()=>{
    resetAnimation();
    stopwatchDisplay.textContent=0;
    updateStopwatchStatus('Остановлен');
});

window.addEventListener('resize', ()=>{
    if(!isAnimating){
        const maxX = animationContainer.offsetWidth - movingBlock.offsetWidth;
        const maxY = animationContainer.offsetHeight - movingBlock.offsetHeight;
        if(currentX>maxX) currentX=maxX;
        if(currentY>maxY) currentY=maxY;
        movingBlock.style.left=currentX+'px';
        movingBlock.style.top=currentY+'px';
    }
});
