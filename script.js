// ========================================
//  АНИМАЦИЯ ЗАГРУЗКИ
// ========================================

window.addEventListener('load', function() {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 500); // небольшая задержка, чтобы увидеть анимацию
});

// ========================================
//  СРАВНЕНИЕ СБОРОК
// ========================================
let selectedBuilds = []     // массив для хранения выбранных ID
// Обновить счетчик и состояние кнопки
function updateCompareBtn (){
    const compareBtn = document.getElementById('compareBtn')
    const compareCount = document.getElementById('compareCount')
    if (compareCount){
        compareCount.textContent = selectedBuilds.length
    }
    if (compareBtn){
        compareBtn.disabled = selectedBuilds.length !== 2
    }
}
// Обработчик клика по чекбоксу
function handleCompareCheckbox(e){
    const checkbox = e.target
    const buildId = checkbox.dataset.id
    if (checkbox.checked){
        // Добавляем в массив, если еще не 2
        if(selectedBuilds.length < 2){
            selectedBuilds.push(buildId)
        } else {
            // Если уже 2, снимаем галочку
            checkbox.checked = false
            alert('Можно выбрать только 2 сборки для сравнения')
            return
        }
    } else {
        // Убираем из массива
        selectedBuilds = selectedBuilds.filter(id => id !== buildId)
    }
    // Блокируем остальные чекбоксы, если выбрано 2
    const allCheckboxes = document.querySelectorAll('.compare-input')
    allCheckboxes.forEach(cb => {
        if (selectedBuilds.length === 2 && !cb.checked){
            cb.disabled = true
        } else {
            cb.disabled = false
        }
    })
    updateCompareBtn();
}
// Открыть окно сравнения
function openCompareModal(){
    if (selectedBuilds.length !== 2) return
    const build1 = document.getElementById(selectedBuilds[0])
    const build2 = document.getElementById(selectedBuilds[1])
    // Собираем данные
    const data1 = getBuildData(build1)
    const data2 = getBuildData(build2)
    // Заполняем колонки
    fillCompareColumn(1, data1);
    fillCompareColumn(2, data2);
    
    // Показываем модалку
    const modal = document.getElementById('compareModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}
// Получить данные сборки
function getBuildData(card){
    return{
        id: card.id,
        title: card.querySelector('.build-title').textContent,
        price: card.querySelector('.build-price').textContent,
        specs: Array.from(card.querySelectorAll('.build-specs li')).map(li => ({
            icon: li.querySelector('i').className,
            text: li.textContent.replace(/[🖥️🎮💾💽]/g, '').trim()
        })),
        likes: card.querySelector('.likes-count').textContent,
        views: card.querySelector('.views-count span').textContent
    }
}
// Заполнить колонку данными
function fillCompareColumn(colIndex, buildData) {
    document.getElementById(`compareTitle${colIndex}`).textContent = buildData.title;
    document.getElementById(`comparePrice${colIndex}`).textContent = buildData.price;
    document.getElementById(`compareLikes${colIndex}`).innerHTML = `<i class="fa-solid fa-heart"></i> ${buildData.likes}`;
    document.getElementById(`compareViews${colIndex}`).innerHTML = `<i class="fa-regular fa-eye"></i> ${buildData.views}`;
    
    // Заполняем комплектующие
    const specsContainer = document.getElementById(`compareSpecs${colIndex}`);
    specsContainer.innerHTML = '';
    
    buildData.specs.forEach(spec => {
        const specItem = document.createElement('div');
        specItem.className = 'compare-spec-item';
        
        const icon = document.createElement('i');
        icon.className = spec.icon;
        
        const textSpan = document.createElement('span');
        textSpan.textContent = spec.text;
        
        specItem.appendChild(icon);
        specItem.appendChild(textSpan);
        specsContainer.appendChild(specItem);
    });
    
    // Сохраняем ID сборки в кнопке
    document.getElementById(`compareSelectBtn${colIndex}`).dataset.buildId = buildData.id;
}

// Закрыть окно сравнения
function closeCompareModal() {
    const modal = document.getElementById('compareModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

// Выбрать сборку из сравнения
function selectFromCompare(e) {
    const buildId = e.currentTarget.dataset.buildId;
    if (!buildId) return;
    
    if (buildId === 'build-budget') selectBuild('budget');
    else if (buildId === 'build-gaming') selectBuild('gaming');
    else if (buildId === 'build-pro') selectBuild('pro');
    
    closeCompareModal();
}


// ========================================
//  МОДАЛЬНОЕ ОКНО
// ========================================

// Открыть модальное окно с деталями сборки
function openModal(buildId) {
    const modal = document.getElementById('buildModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalSpecs = document.getElementById('modalSpecs');
    const modalPrice = document.getElementById('modalPrice');
    const modalLikes = document.getElementById('modalLikes');
    const modalViews = document.getElementById('modalViews');
    
    // Находим карточку
    const card = document.getElementById(buildId);
    if (!card) return;
    
    // Получаем данные из карточки
    const title = card.querySelector('.build-title').textContent;
    const price = card.querySelector('.build-price').textContent;
    const specs = card.querySelectorAll('.build-specs li');
    
    // Заполняем заголовок
    modalTitle.textContent = title;
    
    // Заполняем комплектующие
    modalSpecs.innerHTML = '';
    specs.forEach(spec => {
        const specItem = document.createElement('div');
        specItem.className = 'modal-spec-item';
        
        // Копируем иконку из карточки
        const icon = spec.querySelector('i').cloneNode(true);
        
        // Текст (убираем иконку)
        const text = spec.textContent.replace(/[🖥️🎮💾💽]/g, '').trim();
        
        specItem.appendChild(icon);
        const textSpan = document.createElement('span');
        textSpan.textContent = text;
        specItem.appendChild(textSpan);
        
        modalSpecs.appendChild(specItem);
    });
    
    // Заполняем цену
    modalPrice.textContent = price;
    
    // Заполняем лайки и просмотры
    const likesCount = card.querySelector('.likes-count').textContent;
    const viewsSpan = card.querySelector('.views-count span');
    const viewsCount = viewsSpan ? viewsSpan.textContent : '0';
    
    modalLikes.textContent = likesCount;
    modalViews.textContent = viewsCount;
    
    // Запоминаем id выбранной сборки для кнопки "Выбрать"
    modal.dataset.selectedBuild = buildId;
    
    // Показываем модальное окно
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // запрещаем скролл страницы
}

// Закрыть модальное окно
function closeModal() {
    const modal = document.getElementById('buildModal');
    modal.classList.remove('show');
    document.body.style.overflow = ''; // возвращаем скролл
}

// Закрыть по клику на фон
function closeModalOnClick(event) {
    if (event.target === event.currentTarget) {
        closeModal();
    }
}
// ========================================
//  ЛАЙКИ И ПРОСМОТРЫ
// ========================================
// Ключ для хранения лайков в localStorage
const LIKES_STORAGE_KEY = 'buildLikes';
// Загружаем сохраненные лайки или создаем пустой объект
let buildLikes=JSON.parse(localStorage.getItem(LIKES_STORAGE_KEY) || '{}')
// Сохраняем лайки в localStorage
function saveLikes(){
    localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(buildLikes))
}
// Обновить отображение лайков для конкретной сборки
function updateLikesDisplay(buildId) {
    const likesCount = buildLikes[buildId] || 0;
    const likeBtn = document.querySelector(`.like-btn[data-id="${buildId}"]`);
    if (likeBtn) {
        const countSpan = likeBtn.querySelector('.likes-count');
        countSpan.textContent = likesCount;
        
        // Обновляем класс для иконки (заполненное/пустое сердечко)
        const heartIcon = likeBtn.querySelector('i');
        if (likesCount > 0) {
            heartIcon.className = 'fa-solid fa-heart';
            likeBtn.classList.add('liked');
        } else {
            heartIcon.className = 'fa-regular fa-heart';
            likeBtn.classList.remove('liked');
        }
    }
}
// Обработчик клика по лайку
function handleLikeClick(event){
    const likeBtn = event.currentTarget
    const buildId = likeBtn.dataset.id
    // Увеличиваем счетчик лайков
    buildLikes[buildId]=(buildLikes[buildId]||0)+1
    saveLikes()
    updateLikesDisplay(buildId)
}
function incrementView(buildId) {
    console.log('incrementView вызван для', buildId);  
    
    const viewsSpan = document.querySelector(`#${buildId} .views-count span`);
    console.log('Найден элемент:', viewsSpan);  
    
    if (viewsSpan) {
        let views = parseInt(viewsSpan.textContent) || 0;
        views++;
        viewsSpan.textContent = views;
        console.log('Новое значение:', views);  
    } else {
        console.log('Элемент не найден!');  
    }
}



// ========================================
//  ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (DARK/LIGHT)
// ========================================
// Ждем, когда загрузится DOM
// ========================================
//  ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
// ========================================

document.addEventListener('DOMContentLoaded', function() {

const compareCheckBoxes = document.querySelectorAll('.compare-input')
compareCheckBoxes.forEach(checkbox => {
    checkbox.addEventListener('change',handleCompareCheckbox)
}) 
const compareBtn = document.getElementById('compareBtn')
if (compareBtn){
    compareBtn.addEventListener('click', openCompareModal)
}
// ===== МОДАЛЬНОЕ ОКНО СРАВНЕНИЯ =====
const compareModalClose = document.getElementById('compareModalClose');
const compareModalCloseBtn = document.getElementById('compareModalCloseBtn');
const compareSelectBtn1 = document.getElementById('compareSelectBtn1');
const compareSelectBtn2 = document.getElementById('compareSelectBtn2');
const compareModal = document.getElementById('compareModal');

// Закрытие по крестику
if (compareModalClose) {
    compareModalClose.addEventListener('click', closeCompareModal);
}

// Закрытие по кнопке
if (compareModalCloseBtn) {
    compareModalCloseBtn.addEventListener('click', closeCompareModal);
}

// Закрытие по клику на фон
if (compareModal) {
    compareModal.addEventListener('click', function(e) {
        if (e.target === e.currentTarget) {
            closeCompareModal();
        }
    });
}

// Выбор сборки из сравнения
if (compareSelectBtn1) {
    compareSelectBtn1.addEventListener('click', selectFromCompare);
}

if (compareSelectBtn2) {
    compareSelectBtn2.addEventListener('click', selectFromCompare);
}
// Сброс выбора при загрузке
selectedBuilds = []
updateCompareBtn()
// ===== МОДАЛЬНОЕ ОКНО =====
// Открытие по клику на карточку
const buildCards = document.querySelectorAll('.build-card');
buildCards.forEach(card => {
    card.addEventListener('click', function(e) {
        if (!e.target.closest('.build-button') && 
            !e.target.closest('.like-btn') && 
            !e.target.closest('.compare-checkbox')) {
            openModal(this.id);
        }
    });
});

// Закрытие по крестику
const modalCloseBtn = document.getElementById('modalClose');
if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
}

// Закрытие по кнопке "Закрыть"
const modalCloseFooterBtn = document.getElementById('modalCloseBtn');
if (modalCloseFooterBtn) {
    modalCloseFooterBtn.addEventListener('click', closeModal);
}

// Закрытие по клику на фон
const modal = document.getElementById('buildModal');
if (modal) {
    modal.addEventListener('click', closeModalOnClick);
}

// Кнопка "Выбрать эту сборку" в модалке
const modalSelectBtn = document.getElementById('modalSelectBtn');
if (modalSelectBtn) {
    modalSelectBtn.addEventListener('click', function() {
        const buildId = modal.dataset.selectedBuild;
        if (buildId) {
            // Здесь вызываем функцию выбора сборки (из Урока 9)
            if (buildId === 'build-budget') selectBuild('budget');
            else if (buildId === 'build-gaming') selectBuild('gaming');
            else if (buildId === 'build-pro') selectBuild('pro');
            
            closeModal();
        }
    });
}
// ===== ЛАЙКИ И ПРОСМОТРЫ =====
// ===== ЛАЙКИ =====
    const likeBtns = document.querySelectorAll('.like-btn');
    likeBtns.forEach(btn => {
        const buildId = btn.dataset.id;
        updateLikesDisplay(buildId);
        btn.addEventListener('click', handleLikeClick);
    });
    // ===== ПРОСМОТРЫ =====
    const cards = document.querySelectorAll('.build-card');
    cards.forEach(card => {
    const buildId = card.id;
    if (buildId) {
        incrementView(buildId);
    }
});
    // Загружаем сохраненную тему
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        console.log('🌙 Загружена темная тема');
    }
    
    // Находим кнопку
    const themeButton = document.getElementById('theme-toggle');
    
    if (themeButton) {
        console.log('✅ Кнопка темы найдена');
        
        themeButton.addEventListener('click', function() {
            console.log('🖱️ Клик по кнопке темы');
            
            // ПЕРЕКЛЮЧАЕМ КЛАСС (это главное!)
            document.body.classList.toggle('dark-theme');
            
            // Проверяем, какая тема стала
            if (document.body.classList.contains('dark-theme')) {
                console.log('🌙 Включена темная тема');
                localStorage.setItem('theme', 'dark');
            } else {
                console.log('☀️ Включена светлая тема');
                localStorage.setItem('theme', 'light');
            }
        });
        
    } else {
        console.error('❌ Кнопка с id="theme-toggle" не найдена!');
    }
    // Кнопка копирования
    const copyButton = document.getElementById('copy-config-btn');
    if (copyButton) {
        copyButton.addEventListener('click', copyConfiguration);
        console.log('✅ Кнопка копирования готова');
    }
    const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        filterBuilds(this.dataset.filter);
    });
});
    
});

// ========================================
//  КАЛЬКУЛЯТОР МОЩНОСТИ БП
// ========================================


function calculatePower() {
    // Получаем значения
    const cpuPower = parseInt(document.getElementById('cpu-select').value);
    const gpuPower = parseInt(document.getElementById('gpu-select').value);
    const cpuName = document.getElementById('cpu-select').selectedOptions[0].text;
    const gpuName = document.getElementById('gpu-select').selectedOptions[0].text;
    const basePower = 100;
    // Чекбоксы
    const rgbPower = document.getElementById('rgb-checkbox').checked ? 50 : 0;
    const waterPower = document.getElementById('watercooling-checkbox').checked ? 100 : 0;
    // 1. СЧИТАЕМ
    const totalPower = cpuPower + gpuPower + basePower + rgbPower + waterPower;
    const recommendedPower = Math.round(totalPower * 1.3);
    // 2. ВЫВОДИМ В КОНСОЛЬ (потом!)
    console.log('CPU:', cpuPower, 'GPU:', gpuPower, 'Total:', totalPower, 'Recommended:', recommendedPower);
     // 3. ПОКАЗЫВАЕМ НА СТРАНИЦЕ
    const resultDiv = document.getElementById('result');
    const resultValue = resultDiv.querySelector('.result-value');
    resultValue.textContent = recommendedPower + ' W';
    // ===== ПРОВЕРКА СОВМЕСТИМОСТИ =====
    let warning = '';
    // Проверка 1: Слишком мощный процессор для слабой видеокарты
    if (cpuPower > 150 && gpuPower < 150) {
        warning = '⚠️ Мощный процессор может не раскрыться с этой видеокартой';
    }
    // Проверка 2: Слишком мощная видеокарта для слабого процессора
    if (gpuPower > 250 && cpuPower < 100) {
        warning = '⚠️ Видеокарта может упереться в процессор (бутылочное горлышко)';
    }
    // Проверка 3: Очень большая мощность (нужно хорошее охлаждение)
    if (recommendedPower > 800) {
        warning = '🔥 Высокое энергопотребление! Рекомендуется хорошее охлаждение';
    }
    // Показываем предупреждение, если есть
    const warningElement = document.getElementById('warning-message');
    if (warningElement) {
        warningElement.textContent = warning;
        warningElement.style.display = warning ? 'block' : 'none';
    }
    resultDiv.style.transform="scale(1.05)";
    setTimeout(()=>{
        resultDiv.style.transform = 'scale(1)';
    },200);
    console.log('✅ Расчет выполнен:', recommendedPower + 'W');
}


// ========================================
//  СОБЫТИЕ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// ========================================

document.addEventListener("DOMContentLoaded", function(){
    const calcButton=document.getElementById("calculate-btn");
    if (calcButton){
        calcButton.addEventListener("click", calculatePower);
        console.log("Калькулятор готов к работе!");
    } else{
        console.log("Ошибка кнопка не найдена")
    }
})
// ========================================
//  ВЫБОР ГОТОВОЙ СБОРКИ
// ========================================
function selectBuild(type) {
    console.log('Выбрана сборка:', type);
    
    // Значения для разных сборок
    let cpuValue, gpuValue, rgbChecked, waterChecked;
    
    if (type === 'budget') {
        cpuValue = '65';      // i5-13400F
        gpuValue = '115';     // RTX 3060
        rgbChecked = false;
        waterChecked = false;
    } else if (type === 'gaming') {
        cpuValue = '125';     // i7-13700K
        gpuValue = '220';     // RTX 4070
        rgbChecked = true;
        waterChecked = false;
    } else if (type === 'pro') {
        cpuValue = '170';     // Ryzen 9
        gpuValue = '450';     // RTX 4090
        rgbChecked = true;
        waterChecked = true;
    }
    
    // Устанавливаем значения в калькулятор
    document.getElementById('cpu-select').value = cpuValue;
    document.getElementById('gpu-select').value = gpuValue;
    document.getElementById('rgb-checkbox').checked = rgbChecked;
    document.getElementById('watercooling-checkbox').checked = waterChecked;
    
    // Запускаем расчет
    calculatePower();
    
    // Показываем уведомление
    alert(`✅ Сборка "${type}" загружена в калькулятор!`);
}
// ========================================
//  КОПИРОВАНИЕ КОНФИГУРАЦИИ
// ========================================

function copyConfiguration() {
    const cpuSelect = document.getElementById('cpu-select');
    const gpuSelect = document.getElementById('gpu-select');
    const cpuName = cpuSelect.options[cpuSelect.selectedIndex].text;
    const gpuName = gpuSelect.options[gpuSelect.selectedIndex].text;
    const rgbChecked = document.getElementById('rgb-checkbox').checked;
    const waterChecked = document.getElementById('watercooling-checkbox').checked;
    const resultDiv = document.getElementById('result');
    const resultValue = resultDiv.querySelector('.result-value').textContent;
    // Формируем текст для копирования
    const configText =`
🔧 МОЯ СБОРКА ПК
━━━━━━━━━━━━━━━━
🖥️ Процессор: ${cpuName}
🎮 Видеокарта: ${gpuName}
💡 RGB подсветка: ${rgbChecked ? '✅ Да' : '❌ Нет'}
❄️ Водяное охлаждение: ${waterChecked ? '✅ Да' : '❌ Нет'}
⚡ Рекомендуемая мощность: ${resultValue}

📅 Конфигурация создана с помощью PCBuilder
    `;
    // Копируем в буфер обмена
    navigator.clipboard.writeText(configText).then(() => {
        // Показываем уведомление об успехе
        const copyBtn = document.getElementById('copy-config-btn');
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Скопировано!';
        copyBtn.style.background = '#4CAF50';
        copyBtn.style.color = 'white';
        copyBtn.style.borderColor = '#4CAF50';
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.style.background = 'transparent';
            copyBtn.style.color = '#6C63FF';
            copyBtn.style.borderColor = '#6C63FF';
        }, 2000);
        console.log('✅ Конфигурация скопирована');
    }).catch(err => {
        console.error('❌ Ошибка копирования:', err);
        alert('Не удалось скопировать. Попробуй еще раз.');
    });
}
// ========================================
//  ФИЛЬТРАЦИЯ СБОРОК
// ========================================

function filterBuilds(filter) {
    console.log('Фильтр:', filter);
    
    // Находим все карточки и кнопки фильтров
    const cards = document.querySelectorAll('.build-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Убираем класс active у всех кнопок
    filterBtns.forEach(btn => btn.classList.remove('active'));
    
    // Добавляем класс active нажатой кнопке
    const activeBtn = Array.from(filterBtns).find(btn => btn.dataset.filter === filter);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Фильтруем карточки
    cards.forEach(card => {
        if (filter === 'all') {
            card.style.display = 'block';
        } else {
            if (card.classList.contains(filter)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}