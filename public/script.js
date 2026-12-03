document.addEventListener('DOMContentLoaded', () => {

    let currentSlide = 0;
    const slides = document.querySelectorAll('.about-img');

    window.changeSlide = function(direction) {
        if (slides.length === 0) return; 
        slides[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide + direction + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
    };

    const quickBooking = document.getElementById('quickBooking');
    
    if (quickBooking) {
        quickBooking.addEventListener('submit', async (e) => {
            e.preventDefault(); // Останавливаем перезагрузку страницы
            
            const formData = {
                clientName: document.getElementById('clientName').value,
                phone: document.getElementById('phone').value,
                roomNumber: document.getElementById('roomSelect').value,
                checkIn: document.getElementById('checkIn').value,
                checkOut: document.getElementById('checkOut').value
            };

            try {
                const response = await fetch('/api/bookings', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (result.success) {
                    alert(result.message); 
                    quickBooking.reset();  
                } else {
                    alert('Ошибка: ' + result.message);
                }
            } catch (error) {
                console.error('Ошибка отправки:', error);
                alert('Не удалось связаться с сервером. Проверьте, запущен ли он.');
            }
        });
    }
});