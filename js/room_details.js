document.addEventListener('DOMContentLoaded', function() {
    const viewButtons = document.querySelectorAll('.view-room-details-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Находим соответствующий текст описания комнаты
            const roomDescription = this.closest('.details-room-bloks').querySelector('.lorem-text-room-description');
            
            if (roomDescription) {
                roomDescription.classList.toggle('show');
                
                // Меняем текст кнопки
                const buttonText = this.querySelector('.btn-text');
                if (roomDescription.classList.contains('show')) {
                    buttonText.textContent = 'Hide room details';
                } else {
                    buttonText.textContent = 'View room details';
                }
            }
        });
    });
});
