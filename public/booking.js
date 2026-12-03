
document.addEventListener('DOMContentLoaded', async () => {
    const form = document.getElementById('quickBooking');
    const message = document.getElementById('bookingMessage');

    if (!form || !message) return;

    const phone = document.getElementById('phone');
    const checkIn = document.getElementById('checkIn');
    const checkOut = document.getElementById('checkOut');
    const roomSelect = document.getElementById('roomSelect');
    const submitButton = form.querySelector('button[type="submit"]');

    function showMessage(text, type) {
        message.hidden = false;
        message.classList.remove('notice-success', 'notice-error');
        message.classList.add(
            type === 'success' ? 'notice-success' : 'notice-error'
        );
        message.textContent = text;
    }

    if (typeof supabaseClient === 'undefined') {
        showMessage(
            'Не удалось подключиться к сервису бронирования. Обновите страницу.',
            'error'
        );
        return;
    }

    const client = supabaseClient;

    let user;

    try {
        const { data, error } = await client.auth.getUser();

        if (error) throw error;

        user = data.user;

    } catch (error) {
        console.error('Ошибка проверки пользователя:', error);

        showMessage(
            'Не удалось проверить авторизацию. Попробуйте обновить страницу.',
            'error'
        );
        return;
    }

    if (!user) {
        const returnUrl =
            'auth.html?redirect=' + encodeURIComponent('booking.html');

        window.location.replace(returnUrl);
        return;
    }

    const metadata = user.user_metadata || {};

    const clientName = document.getElementById('clientName');
    const email = document.getElementById('email');

    if (clientName && !clientName.value) {
        clientName.value = metadata.full_name || '';
    }

    if (phone && !phone.value) {
        phone.value = metadata.phone || '';
    }

    if (email && !email.value) {
        email.value = user.email || '';
    }

    const params = new URLSearchParams(window.location.search);
    const requestedRoom = params.get('room');

    if (
        requestedRoom &&
        [...roomSelect.options].some(
            option => option.value === requestedRoom
        )
    ) {
        roomSelect.value = requestedRoom;
    }

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10);

    checkIn.min = localToday;
    checkOut.min = localToday;

    checkIn.addEventListener('change', () => {
        checkOut.min = checkIn.value || localToday;

        if (checkOut.value && checkOut.value <= checkIn.value) {
            checkOut.value = '';
        }
    });

    phone.addEventListener('input', () => {
        let digits = phone.value.replace(/\D/g, '');

        if (digits.startsWith('8')) {
            digits = '7' + digits.slice(1);
        }

        if (!digits.startsWith('7') && digits.length) {
            digits = '7' + digits;
        }

        digits = digits.slice(0, 11);

        let formatted = '+7';

        if (digits.length > 1) {
            formatted += ' (' + digits.slice(1, 4);
        }

        if (digits.length >= 4) {
            formatted += ')';
        }

        if (digits.length > 4) {
            formatted += ' ' + digits.slice(4, 7);
        }

        if (digits.length > 7) {
            formatted += '-' + digits.slice(7, 9);
        }

        if (digits.length > 9) {
            formatted += '-' + digits.slice(9, 11);
        }

        phone.value = digits.length ? formatted : '';
    });

    form.addEventListener('submit', async event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const phoneDigits = phone.value.replace(/\D/g, '');

        if (phoneDigits.length !== 11) {
            showMessage(
                'Проверьте номер телефона: укажите 11 цифр.',
                'error'
            );
            phone.focus();
            return;
        }

        if (checkOut.value <= checkIn.value) {
            showMessage(
                'Дата выезда должна быть позже даты заезда.',
                'error'
            );
            checkOut.focus();
            return;
        }

        if (!document.getElementById('consent').checked) {
            showMessage(
                'Необходимо согласиться на обработку персональных данных.',
                'error'
            );
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = 'Отправляем заявку...';

        try {
            const { data: authData, error: authError } =
                await client.auth.getUser();

            if (authError) throw authError;

            const currentUser = authData.user;

            if (!currentUser) {
                window.location.href =
                    'auth.html?redirect=booking.html';
                return;
            }

            const bookingData = {
                user_id: currentUser.id,

                client_name: clientName.value.trim(),
                phone: phone.value.trim(),
                email: email.value.trim() || null,

                messenger: document.getElementById('messenger').value,

                room: roomSelect.value,
                pet_type: document.getElementById('petType').value,

                check_in: checkIn.value,
                check_out: checkOut.value,

                breed:
                    document.getElementById('breed').value.trim() || null,

                pet_age:
                    document.getElementById('petAge').value.trim() || null,

                notes:
                    document.getElementById('notes').value.trim() || null
            };

            const { error } = await client
                .from('bookings')
                .insert(bookingData);

            if (error) throw error;

            showMessage(
                'Ваша заявка успешно отправлена и сохранена! Администратор свяжется с вами для подтверждения бронирования.',
                'success'
            );

            form.reset();

            if (
                requestedRoom &&
                [...roomSelect.options].some(
                    option => option.value === requestedRoom
                )
            ) {
                roomSelect.value = requestedRoom;
            }

            // Восстанавливаем данные клиента
            clientName.value = metadata.full_name || '';
            phone.value = metadata.phone || '';
            email.value = currentUser.email || '';

            checkIn.min = localToday;
            checkOut.min = localToday;

        } catch (error) {
            console.error('Ошибка сохранения бронирования:', error);

            let errorText =
                'Не удалось отправить заявку. Попробуйте ещё раз немного позже.';

            if (
                error.message &&
                error.message.toLowerCase().includes('row-level security')
            ) {
                errorText =
                    'Не удалось подтвердить доступ к бронированию. Войдите в аккаунт заново.';
            }

            showMessage(errorText, 'error');

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'Отправить заявку →';
        }
    });
});
