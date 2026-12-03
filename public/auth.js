
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabs = document.querySelectorAll('.auth-tab');
    const title = document.getElementById('authTitle');
    const subtitle = document.getElementById('authSubtitle');
    const message = document.getElementById('authMessage');

    function getRedirectTarget() {
        const requested = new URLSearchParams(window.location.search)
            .get('redirect');

        return requested === 'booking.html'
            ? 'booking.html'
            : 'account.html';
    }

    const redirectTarget = getRedirectTarget();

    function showMessage(text, type) {
        message.textContent = text;
        message.className = 'auth-message ' + type;
    }

    function clearMessage() {
        message.textContent = '';
        message.className = 'auth-message';
    }

    function switchTab(tabName) {
        clearMessage();

        tabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        loginForm.classList.toggle('active', tabName === 'login');
        registerForm.classList.toggle('active', tabName === 'register');

        if (tabName === 'login') {
            title.textContent = 'Добро пожаловать!';
            subtitle.textContent = 'Войдите в свой аккаунт Zoo Hotel';
        } else {
            title.textContent = 'Создать аккаунт';
            subtitle.textContent = 'Зарегистрируйтесь в Zoo Hotel';
        }
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            switchTab(tab.dataset.tab);
        });
    });

    function getClient() {
        if (typeof supabaseClient === 'undefined') {
            throw new Error(
                'Supabase не подключён. Проверьте файл supabase.js.'
            );
        }

        return supabaseClient;
    }

    loginForm.addEventListener('submit', async event => {
        event.preventDefault();
        clearMessage();

        const button = loginForm.querySelector('button[type="submit"]');
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        button.disabled = true;
        button.textContent = 'Выполняется вход...';

        try {
            const client = getClient();

            const { data, error } = await client.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw error;

            if (!data.session) {
                throw new Error(
                    'Не удалось создать сеанс. Попробуйте ещё раз.'
                );
            }

            showMessage(
                'Вы успешно вошли! Перенаправляем...',
                'success'
            );

            window.location.href = redirectTarget;

        } catch (error) {
            console.error('Ошибка входа:', error);

            let errorText = error.message;

            if (
                error.message.toLowerCase().includes(
                    'invalid login credentials'
                )
            ) {
                errorText = 'Неверная почта или пароль.';
            }

            showMessage(errorText, 'error');

            button.disabled = false;
            button.textContent = 'Войти в аккаунт';
        }
    });

    registerForm.addEventListener('submit', async event => {
        event.preventDefault();
        clearMessage();

        const button = registerForm.querySelector(
            'button[type="submit"]'
        );

        const fullName = document
            .getElementById('registerName').value.trim();

        const email = document
            .getElementById('registerEmail').value.trim();

        const phone = document
            .getElementById('registerPhone').value.trim();

        const password = document
            .getElementById('registerPassword').value;

        const passwordRepeat = document
            .getElementById('registerPasswordRepeat').value;

        const phoneDigits = phone.replace(/\D/g, '');

        if (phoneDigits.length < 7) {
            showMessage(
                'Введите корректный номер телефона.',
                'error'
            );
            return;
        }

        if (password.length < 6) {
            showMessage(
                'Пароль должен содержать минимум 6 символов.',
                'error'
            );
            return;
        }

        if (password !== passwordRepeat) {
            showMessage(
                'Пароли не совпадают. Проверьте оба поля.',
                'error'
            );
            return;
        }

        button.disabled = true;
        button.textContent = 'Создаём аккаунт...';

        try {
            const client = getClient();

            const { data, error } = await client.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                        phone: phone
                    },
                    emailRedirectTo:
                        window.location.origin +
                        '/auth.html?redirect=' +
                        encodeURIComponent(redirectTarget)
                }
            });

            if (error) throw error;

            if (data.session) {
                showMessage(
                    'Регистрация прошла успешно! Перенаправляем...',
                    'success'
                );

                window.location.href = redirectTarget;
                return;
            }

            showMessage(
                'Аккаунт создан! Проверьте почту и подтвердите регистрацию по ссылке из письма. После подтверждения войдите в аккаунт.',
                'success'
            );

            registerForm.reset();

        } catch (error) {
            console.error('Ошибка регистрации:', error);

            let errorText = error.message;

            if (
                error.message.toLowerCase().includes('already registered')
            ) {
                errorText =
                    'Этот адрес электронной почты уже зарегистрирован.';
            }

            if (
                error.message.toLowerCase().includes(
                    'email rate limit exceeded'
                )
            ) {
                errorText =
                    'Слишком много запросов на отправку писем. Попробуйте позже.';
            }

            showMessage(errorText, 'error');

        } finally {
            button.disabled = false;
            button.textContent = 'Создать аккаунт';
        }
    });

    (async () => {
        try {
            const client = getClient();
            const { data, error } = await client.auth.getSession();

            if (error) throw error;

            if (data.session) {
                window.location.href = redirectTarget;
            }

        } catch (error) {
            console.error('Проверка сеанса:', error);
        }
    })();
});
