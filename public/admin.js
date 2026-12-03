document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('bookingsTableBody');

    fetch('/api/bookings')
        .then(res => res.json())
        .then(data => {
            if (data.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Пока нет ни одного бронирования</td></tr>';
                return;
            }

            data.forEach(booking => {
                const row = document.createElement('tr');
                
                const dateFormatted = booking.bookingDate ? new Date(booking.bookingDate).toLocaleDateString('ru-RU') : 'Не указана';

                row.innerHTML = `
                    <td>${booking.id}</td>
                    <td>${booking.clientName}</td>
                    <td>${booking.phone}</td>
                    <td>${dateFormatted}</td>
                    <td><span class="status-badge">Активно</span></td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(err => {
            console.error('Ошибка загрузки данных:', err);
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:red;">Ошибка загрузки данных с сервера</td></tr>';
        });
});