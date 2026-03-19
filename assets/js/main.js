// Проверяем какая версия Vue подключена
if (typeof Vue !== 'undefined' && Vue.version && Vue.version.startsWith('3')) {
    // Для Vue 3
    const app = Vue.createApp({
        data() {
            return {
                cars: [],
                nextId: 3,
                showForm: false
            }
        },
        mounted() {
            this.loadFromStorage();
            this.renderCars();
            
            // Навешиваем обработчики на существующие кнопки
            document.getElementById('showFormBtn').addEventListener('click', () => {
                this.toggleForm(true);
            });
            
            document.getElementById('saveCarBtn').addEventListener('click', () => {
                this.addNewCar();
            });
            
            document.getElementById('cancelFormBtn').addEventListener('click', () => {
                this.toggleForm(false);
            });
            
            // Обработчики для полей ввода
            document.getElementById('carNameInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addNewCar();
            });
            
            document.getElementById('carNumberInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addNewCar();
            });
        },
        methods: {
            // Сохранение в localStorage
            saveToStorage() {
                localStorage.setItem('vodokanal_cars_final', JSON.stringify(this.cars));
                localStorage.setItem('vodokanal_nextId_final', this.nextId);
            },
            
            // Загрузка из localStorage
            loadFromStorage() {
                const stored = localStorage.getItem('vodokanal_cars_final');
                if (stored) {
                    try {
                        this.cars = JSON.parse(stored);
                    } catch (e) {
                        this.cars = [];
                    }
                } else {
                    // Начальные данные
                    this.cars = [
                        {
                            id: 1,
                            name: 'КАМАЗ-65115',
                            number: 'K123AB799',
                            tripsCount: 8,
                            history: [
                                { type: 'arrival', time: '18.03.25 17:30' },
                                { type: 'departure', time: '18.03.25 08:05' },
                                { type: 'arrival', time: '17.03.25 16:48' }
                            ]
                        },
                        {
                            id: 2,
                            name: 'ГАЗ-3302',
                            number: 'B456OP197',
                            tripsCount: 12,
                            history: [
                                { type: 'arrival', time: '18.03.25 16:20' },
                                { type: 'departure', time: '18.03.25 09:30' }
                            ]
                        }
                    ];
                }
                
                const storedNextId = localStorage.getItem('vodokanal_nextId_final');
                if (storedNextId) {
                    this.nextId = parseInt(storedNextId, 10);
                } else {
                    this.nextId = 3;
                }
            },
            
            // Отрисовка карточек
            renderCars() {
                const carsList = document.getElementById('carsList');
                
                if (this.cars.length === 0) {
                    carsList.innerHTML = `<div class="placeholder-message">Нет добавленных транспортных средств</div>`;
                    return;
                }
                
                let html = '';
                this.cars.forEach(car => {
                    // Формируем историю
                    let historyHtml = '';
                    if (car.history && car.history.length > 0) {
                        car.history.forEach(entry => {
                            const typeText = entry.type === 'departure' ? 'Выезд' : 'Приезд';
                            const typeClass = entry.type === 'departure' ? 'departure' : 'arrival';
                            historyHtml += `
                                <li class="history-item">
                                    <span class="history-date">${entry.time}</span>
                                    <span class="history-type ${typeClass}">${typeText}</span>
                                </li>
                            `;
                        });
                    } else {
                        historyHtml = `<li class="empty-history">Нет записей</li>`;
                    }
                    
                    html += `
                        <div class="car-card" data-id="${car.id}">
                            <div class="car-header">
                                <span class="car-title">${this.escapeHtml(car.name)}</span>
                                <span class="car-number">${this.escapeHtml(car.number)}</span>
                            </div>
                            
                            <div class="trip-counter">
                                <span>${car.tripsCount}</span> доступно проездов
                            </div>
                            
                            <div class="history-section">
                                <div class="history-title">ИСТОРИЯ</div>
                                <ul class="history-list">
                                    ${historyHtml}
                                </ul>
                            </div>
                        </div>
                    `;
                });
                
                carsList.innerHTML = html;
            },
            
            // Добавление новой машины
            addNewCar() {
                const nameInput = document.getElementById('carNameInput');
                const numberInput = document.getElementById('carNumberInput');
                
                const name = nameInput.value.trim();
                const number = numberInput.value.trim();
                
                if (!name || !number) {
                    alert('Заполните оба поля');
                    return;
                }
                
                const newCar = {
                    id: this.nextId++,
                    name: name,
                    number: number,
                    tripsCount: 0,
                    history: []
                };
                
                this.cars.push(newCar);
                
                // Очищаем поля
                nameInput.value = '';
                numberInput.value = '';
                
                // Скрываем форму
                this.toggleForm(false);
                
                // Сохраняем и перерисовываем
                this.saveToStorage();
                this.renderCars();
            },
            
            // Переключение формы
            toggleForm(show) {
                const form = document.getElementById('addForm');
                if (show) {
                    form.classList.add('visible');
                    document.getElementById('carNameInput').focus();
                } else {
                    form.classList.remove('visible');
                    document.getElementById('carNameInput').value = '';
                    document.getElementById('carNumberInput').value = '';
                }
                this.showForm = show;
            },
            
            // Экранирование HTML
            escapeHtml(unsafe) {
                if (!unsafe) return '';
                return unsafe
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#039;');
            }
        }
    });
    
    app.mount('#app');
    
} else {
    // Для Vue 2
    new Vue({
        el: '#app',
        data: {
            cars: [],
            nextId: 3,
            showForm: false
        },
        mounted() {
            this.loadFromStorage();
            this.renderCars();
            
            document.getElementById('showFormBtn').addEventListener('click', () => {
                this.toggleForm(true);
            });
            
            document.getElementById('saveCarBtn').addEventListener('click', () => {
                this.addNewCar();
            });
            
            document.getElementById('cancelFormBtn').addEventListener('click', () => {
                this.toggleForm(false);
            });
            
            document.getElementById('carNameInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addNewCar();
            });
            
            document.getElementById('carNumberInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addNewCar();
            });
        },
        methods: {
            saveToStorage() {
                localStorage.setItem('vodokanal_cars_final_vue2', JSON.stringify(this.cars));
                localStorage.setItem('vodokanal_nextId_final_vue2', this.nextId);
            },
            
            loadFromStorage() {
                const stored = localStorage.getItem('vodokanal_cars_final_vue2');
                if (stored) {
                    try {
                        this.cars = JSON.parse(stored);
                    } catch (e) {
                        this.cars = [];
                    }
                } else {
                    this.cars = [
                        {
                            id: 1,
                            name: 'КАМАЗ-65115',
                            number: 'K123AB799',
                            tripsCount: 8,
                            history: [
                                { type: 'arrival', time: '18.03.25 17:30' },
                                { type: 'departure', time: '18.03.25 08:05' },
                                { type: 'arrival', time: '17.03.25 16:48' }
                            ]
                        },
                        {
                            id: 2,
                            name: 'ГАЗ-3302',
                            number: 'B456OP197',
                            tripsCount: 12,
                            history: [
                                { type: 'arrival', time: '18.03.25 16:20' },
                                { type: 'departure', time: '18.03.25 09:30' }
                            ]
                        }
                    ];
                }
                
                const storedNextId = localStorage.getItem('vodokanal_nextId_final_vue2');
                if (storedNextId) {
                    this.nextId = parseInt(storedNextId, 10);
                } else {
                    this.nextId = 3;
                }
            },
            
            renderCars() {
                const carsList = document.getElementById('carsList');
                
                
                if (this.cars.length === 0) {
                    carsList.innerHTML = `<div class="placeholder-message">Нет добавленных транспортных средств</div>`;
                    return;
                }
                
                let html = '';
                this.cars.forEach(car => {
                    let historyHtml = '';
                    if (car.history && car.history.length > 0) {
                        car.history.forEach(entry => {
                            const typeText = entry.type === 'departure' ? 'Выезд' : 'Приезд';
                            const typeClass = entry.type === 'departure' ? 'departure' : 'arrival';
                            historyHtml += `
                                <li class="history-item">
                                    <span class="history-date">${entry.time}</span>
                                    <span class="history-type ${typeClass}">${typeText}</span>
                                </li>
                            `;
                        });
                    } else {
                        historyHtml = `<li class="empty-history">Нет записей</li>`;
                    }
                    
                    html += `
                        <div class="car-card" data-id="${car.id}">
                            <div class="car-header">
                                <span class="car-title">${this.escapeHtml(car.name)}</span>
                                <span class="car-number">${this.escapeHtml(car.number)}</span>
                            </div>
                            
                            <div class="trip-counter">
                                <span>${car.tripsCount}</span> доступно проездов
                            </div>
                            
                            <div class="history-section">
                                <div class="history-title">ИСТОРИЯ</div>
                                <ul class="history-list">
                                    ${historyHtml}
                                </ul>
                            </div>
                        </div>
                    `;
                });
                
                carsList.innerHTML = html;
            },
            
            addNewCar() {
                const nameInput = document.getElementById('carNameInput');
                const numberInput = document.getElementById('carNumberInput');
                
                const name = nameInput.value.trim();
                const number = numberInput.value.trim();
                
                if (!name || !number) {
                    alert('Заполните оба поля');
                    return;
                }
                
                const newCar = {
                    id: this.nextId++,
                    name: name,
                    number: number,
                    tripsCount: 0,
                    history: []
                };
                
                this.cars.push(newCar);
                
                nameInput.value = '';
                numberInput.value = '';
                
                this.toggleForm(false);
                this.saveToStorage();
                this.renderCars();
            },
            
            toggleForm(show) {
                const form = document.getElementById('addForm');
                if (show) {
                    form.classList.add('visible');
                    document.getElementById('carNameInput').focus();
                } else {
                    form.classList.remove('visible');
                    document.getElementById('carNameInput').value = '';
                    document.getElementById('carNumberInput').value = '';
                }
                this.showForm = show;
            },
            
            escapeHtml(unsafe) {
                if (!unsafe) return '';
                return unsafe
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#039;');
            }
        }
    });
}