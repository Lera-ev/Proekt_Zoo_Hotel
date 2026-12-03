
(() => {
    const rooms = {
        classic: {
            name: 'Классик',
            pet: 'Для кошек',
            area: '0,7 м²',
            price: 'от 450 ₽ / сутки',
            image: '/images/Classic.webp',

            intro: 'Компактный уютный номер для спокойного отдыха одного питомца.',

            description: 'Личное пространство, где кошка может спокойно отдохнуть, понаблюдать за окружающим миром и сохранить привычный ритм дня.',

            features: [
                'Уютное индивидуальное место для отдыха',
                'Миски для воды и корма',
                'Регулярная уборка номера',
                'Внимание к привычкам и режиму питомца'
            ]
        },

        classicPlus: {
            name: 'Классик Plus',
            pet: 'Для кошек',
            area: '1,5 м²',
            price: 'от 600 ₽ / сутки',
            image: '/images/Classic_Plus.webp',

            intro: 'Больше пространства для отдыха, движения и любимых вещей.',

            description: 'Просторный вариант для одного питомца или двух кошек, которые привыкли жить вместе. Подходит тем, кому важно дополнительное личное пространство.',

            features: [
                'Увеличенная площадь номера',
                'Место для лежанки и любимых игрушек',
                'Миски для воды и корма',
                'Регулярная уборка и индивидуальный уход'
            ]
        },

        comfort: {
            name: 'Комфорт',
            pet: 'Для собак',
            area: '1,5 м²',
            price: 'от 550 ₽ / сутки',
            image: '/images/Comfort.webp',

            intro: 'Отдельное пространство для отдыха после прогулок.',

            description: 'Комфортное размещение для собаки с учётом её размера, характера и привычного распорядка. Детали ухода согласуются с владельцем.',

            features: [
                'Отдельное место для отдыха',
                'Соблюдение согласованного режима',
                'Миски для воды и корма',
                'Внимание к особенностям характера собаки'
            ]
        }
    };

    const params = new URLSearchParams(window.location.search);
    const key = params.get('type') || 'classic';

    const room = rooms[key] || rooms.classic;

    document.title = `${room.name} — Zoo Hotel`;

    document.getElementById('crumbRoom').textContent = room.name;
    document.getElementById('roomTitle').textContent = room.name;
    document.getElementById('roomIntro').textContent = room.intro;

    document.getElementById('roomPet').textContent = room.pet;
    document.getElementById('roomArea').textContent = room.area;
    document.getElementById('roomPrice').textContent = room.price;

    const roomPhoto = document.getElementById('roomPhoto');

    roomPhoto.src = room.image;
    roomPhoto.alt = `Номер «${room.name}»`;

    document.getElementById('roomDescription').textContent = room.description;

    document.getElementById('roomFeatures').innerHTML =
        room.features
            .map(item => `<li>${item}</li>`)
            .join('');

    document.getElementById('bookRoom').href =
        `booking.html?room=${encodeURIComponent(key)}`;

})();
