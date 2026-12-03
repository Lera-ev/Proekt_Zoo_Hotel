
document.addEventListener('DOMContentLoaded', () => {
    // Переключение разделов личного кабинета
    const tabs = document.querySelectorAll('.account-tab[data-tab]');
    const panels = document.querySelectorAll('.account-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;

            tabs.forEach(item => item.classList.remove('active'));
            panels.forEach(panel => panel.classList.remove('active'));

            tab.classList.add('active');

            const targetPanel = document.getElementById(`panel-${target}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // Данные профиля в демонстрационном режиме
    const profileForm = document.getElementById('profileForm');

    if (profileForm) {
        const fields = {
            firstName: document.getElementById('firstName'),
            lastName: document.getElementById('lastName'),
            email: document.getElementById('email'),
            phone: document.getElementById('phone')
        };

        const savedProfile = JSON.parse(
            localStorage.getItem('zooHotelProfile') || 'null'
        );

        if (savedProfile) {
            Object.keys(fields).forEach(key => {
                if (fields[key] && savedProfile[key] !== undefined) {
                    fields[key].value = savedProfile[key];
                }
            });
        }

        function updateUserInfo() {
            const firstName = fields.firstName.value.trim();
            const lastName = fields.lastName.value.trim();
            const email = fields.email.value.trim();

            const fullName = `${firstName} ${lastName}`.trim();

            document.getElementById('sidebarUserName').textContent =
                fullName || 'Гость Zoo Hotel';

            document.getElementById('sidebarUserEmail').textContent =
                email || 'Email не указан';

            document.getElementById('userAvatar').textContent =
                firstName ? firstName.charAt(0).toUpperCase() : 'Г';

        }

        updateUserInfo();

        profileForm.addEventListener('submit', event => {
            event.preventDefault();

            const profile = {};

            Object.keys(fields).forEach(key => {
                profile[key] = fields[key].value.trim();
            });

            localStorage.setItem('zooHotelProfile', JSON.stringify(profile));
            updateUserInfo();

            const message = document.getElementById('profileMessage');
            message.textContent = 'Изменения сохранены';

            setTimeout(() => {
                message.textContent = '';
            }, 3000);
        });
    }

    // Сохранение настроек уведомлений
    const saveSettingsButton = document.getElementById('saveSettings');

    if (saveSettingsButton) {
        const newsToggle = document.getElementById('newsToggle');
        const bookingToggle = document.getElementById('bookingToggle');

        const savedSettings = JSON.parse(
            localStorage.getItem('zooHotelSettings') || 'null'
        );

        if (savedSettings) {
            newsToggle.checked = savedSettings.news !== false;
            bookingToggle.checked = savedSettings.booking !== false;
        }

        saveSettingsButton.addEventListener('click', () => {
            const settings = {
                news: newsToggle.checked,
                booking: bookingToggle.checked
            };

            localStorage.setItem('zooHotelSettings', JSON.stringify(settings));

            const message = document.getElementById('settingsMessage');
            message.textContent = 'Настройки сохранены';

            setTimeout(() => {
                message.textContent = '';
            }, 3000);
        });
    }

    // Выход — пока только демонстрационное действие
    const logoutButton = document.getElementById('logoutButton');

    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            const confirmed = confirm('Вы действительно хотите выйти из личного кабинета?');

            if (confirmed) {
                window.location.href = 'index.html';
            }
        });
    }
});
