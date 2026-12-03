
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('inquiryForm');
    const status = document.getElementById('inquiryStatus');
    const phone = document.getElementById('inquiryPhone');
    const submitButton = document.getElementById('inquirySubmit');

    if (!form || !status || !phone || !submitButton) return;

    phone.addEventListener('input', () => {
        let digits = phone.value.replace(/\D/g, '');

        if (digits.startsWith('8')) {
            digits = '7' + digits.slice(1);
        }

        if (!digits.startsWith('7') && digits.length) {
            digits = '7' + digits;
        }

        digits = digits.slice(0, 11);

        let value = '+7';

        if (digits.length > 1) {
            value += ' (' + digits.slice(1, 4);
        }

        if (digits.length >= 4) {
            value += ')';
        }

        if (digits.length > 4) {
            value += ' ' + digits.slice(4, 7);
        }

        if (digits.length > 7) {
            value += '-' + digits.slice(7, 9);
        }

        if (digits.length > 9) {
            value += '-' + digits.slice(9, 11);
        }

        phone.value = digits.length ? value : '';
    });

    function showMessage(text, type) {
        status.hidden = false;
        status.classList.remove('notice-success', 'notice-error');
        status.classList.add(type);
        status.textContent = text;
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        status.hidden = true;
        status.textContent = '';

        if (!form.reportValidity()) return;

        const phoneDigits = phone.value.replace(/\D/g, '');

        if (phoneDigits.length !== 11) {
            showMessage(
                'Пожалуйста, укажите корректный номер телефона из 11 цифр.',
                'notice-error'
            );

            phone.focus();
            return;
        }

        if (typeof supabaseClient === 'undefined') {
            showMessage(
                'Не удалось подключиться к системе отправки. Обновите страницу и попробуйте ещё раз.',
                'notice-error'
            );
            return;
        }

        const name = document.getElementById('inquiryName').value.trim();
        const email = document.getElementById('inquiryEmail').value.trim();
        const channel = document.getElementById('inquiryChannel').value;
        const topic = document.getElementById('inquiryTopic').value;
        const messageText = document.getElementById('inquiryText').value.trim();

        const inquiryData = {
            name: name,
            phone: phone.value.trim(),
            email: email || null,
            channel: channel,
            topic: topic,
            message: messageText
        };

        submitButton.disabled = true;
        submitButton.textContent = 'Отправляем...';

        try {
            const { error } = await supabaseClient
                .from('inquiries')
                .insert(inquiryData);

            if (error) throw error;

            form.reset();

            showMessage(
                'Заявка успешно отправлена! Мы скоро с вами свяжемся ❤️',
                'notice-success'
            );

        } catch (error) {
            console.error('Ошибка отправки заявки:', error);

            showMessage(
                'Не удалось отправить заявку. Пожалуйста, попробуйте ещё раз немного позже.',
                'notice-error'
            );

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'Отправить заявку →';
        }
    });
});
