document.addEventListener('DOMContentLoaded', function() {
    const thumbnails = document.querySelectorAll('.thumb-box');
    const heroSection = document.getElementById('hero-bg');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // 1. Get the image path from the data attribute
            const newBg = this.getAttribute('data-bg');

            // 2. Change the background image 
            // Note: We keep the linear-gradient overlay so text remains readable
            heroSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${newBg}')`;

            // 3. Update the active class for the border effect
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// slideshow///

const items = document.querySelectorAll('.gallery-item');

items.forEach(item => {
  item.addEventListener('click', () => {
    // Remove active class from all items
    items.forEach(i => i.classList.remove('active'));
    // Add active class to the clicked item
    item.classList.add('active');
  });
});

// form///

(function() {
            const form = document.getElementById('tripForm');
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const data = {
                    mode: document.querySelector('input[name="tripMode"]:checked').value,
                    name: document.getElementById('custName').value,
                    date: document.getElementById('travelDate').value,
                    city: document.getElementById('destCity').value,
                    class: document.getElementById('travelClass').value
                };

                console.log('Booking Data:', data);
                alert(`Booking Successful!\n\nName: ${data.name}\nDestination: ${data.city}\nDate: ${data.date}`);
            });
        })();