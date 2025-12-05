document.addEventListener('DOMContentLoaded', () => {
    // Booking Form Handling
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const court = document.getElementById('court').value;
            
            if (!name || !date || !time || !court) {
                alert('Please fill in all fields');
                return;
            }
            
            // In a real app, this would send data to a backend
            alert(`Booking Confirmed!\n\nName: ${name}\nDate: ${date}\nTime: ${time}\nCourt: ${court}\n\nWe look forward to seeing you on the court!`);
            
            bookingForm.reset();
        });
    }

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    // Dynamic Fixtures (Example Data)
    const fixtures = [
        {
            day: '12',
            month: 'Dec',
            title: 'Club Championship Finals',
            time: '10:00 AM',
            location: 'Main Court',
            player1: 'S. Williams',
            player2: 'M. Sharapova'
        },
        {
            day: '15',
            month: 'Dec',
            title: 'Junior Tournament',
            time: '09:00 AM',
            location: 'Court 3',
            player1: 'Under 18s',
            player2: 'Open'
        },
        {
            day: '18',
            month: 'Dec',
            title: 'Mixed Doubles Social',
            time: '02:00 PM',
            location: 'Clay Courts',
            player1: 'Members',
            player2: 'Guests'
        },
        {
            day: '22',
            month: 'Dec',
            title: 'Holiday Cup',
            time: '11:00 AM',
            location: 'Grass Court 1',
            player1: 'Team A',
            player2: 'Team B'
        }
    ];

    const fixturesGrid = document.getElementById('fixturesGrid');
    if (fixturesGrid) {
        // Clear existing static content if we want to load purely dynamic
        fixturesGrid.innerHTML = '';
        
        fixtures.forEach(fixture => {
            const card = document.createElement('div');
            card.className = 'fixture-card';
            
            card.innerHTML = `
                <div class="fixture-date">
                    <span class="day">${fixture.day}</span>
                    <span class="month">${fixture.month}</span>
                </div>
                <div class="fixture-details">
                    <h3>${fixture.title}</h3>
                    <p>${fixture.location} • ${fixture.time}</p>
                    <div class="players">
                        <span>${fixture.player1}</span> vs <span>${fixture.player2}</span>
                    </div>
                </div>
            `;
            
            fixturesGrid.appendChild(card);
        });
    }

    // Mobile Menu Toggle (Simple implementation)
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'white';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            }
        });
    }

    // Hero Slider
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if (slides.length > 0) {
        setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    // --- NEW FEATURES IMPLEMENTATION ---

    // 1. Quality Courses Data
    const courses = [
        {
            id: 'course-beginner',
            title: 'Tennis 101: Beginner',
            description: 'Perfect for those picking up a racquet for the first time. Learn the basics of grip, swing, and rules.',
            price: 120,
            image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            tag: 'Beginner'
        },
        {
            id: 'course-intermediate',
            title: 'Intermediate Skills',
            description: 'Refine your technique, improve your serve, and learn match strategy.',
            price: 180,
            image: 'https://images.unsplash.com/photo-1599474924187-334a405be2ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            tag: 'Intermediate'
        },
        {
            id: 'course-advanced',
            title: 'Advanced Masterclass',
            description: 'High-intensity drills and mental conditioning for competitive players.',
            price: 250,
            image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            tag: 'Advanced'
        }
    ];

    // Render Courses
    const coursesGrid = document.getElementById('coursesGrid');
    if (coursesGrid) {
        courses.forEach(course => {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            courseCard.innerHTML = `
                <div class="course-image" style="background-image: url('${course.image}');"></div>
                <div class="course-content">
                    <span class="course-tag">${course.tag}</span>
                    <h3>${course.title}</h3>
                    <p>${course.description}</p>
                    <div class="course-footer">
                        <span class="course-price">$${course.price}</span>
                        <button class="btn-primary add-to-cart" 
                            data-id="${course.id}" 
                            data-name="${course.title}" 
                            data-price="${course.price}">
                            Add to Cart
                        </button>
                    </div>
                </div>
            `;
            coursesGrid.appendChild(courseCard);
        });
    }

    // 2. Cart Functionality
    let cart = JSON.parse(localStorage.getItem('aceTennisCart')) || [];
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.querySelector('.close-cart');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    const cartCountElement = document.getElementById('cartCount');

    function updateCart() {
        // Update LocalStorage
        localStorage.setItem('aceTennisCart', JSON.stringify(cart));

        // Update Count
        if (cartCountElement) cartCountElement.textContent = cart.length;

        // Render Items
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = '';
            let total = 0;

            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
            } else {
                cart.forEach((item, index) => {
                    total += parseFloat(item.price);
                    const itemElement = document.createElement('div');
                    itemElement.className = 'cart-item';
                    itemElement.innerHTML = `
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <p>$${item.price}</p>
                        </div>
                        <span class="remove-item" data-index="${index}">Remove</span>
                    `;
                    cartItemsContainer.appendChild(itemElement);
                });
            }

            // Update Total
            if (cartTotalElement) cartTotalElement.textContent = '$' + total.toFixed(2);

            // Add Event Listeners to Remove Buttons
            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const index = e.target.getAttribute('data-index');
                    cart.splice(index, 1);
                    updateCart();
                });
            });
        }
    }

    // Add to Cart Event Delegation
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const id = e.target.getAttribute('data-id');
            const name = e.target.getAttribute('data-name');
            const price = e.target.getAttribute('data-price');

            cart.push({ id, name, price });
            updateCart();
            
            // Open cart to show confirmation
            if (cartModal) cartModal.classList.add('open');
        }
    });

    // Toggle Cart Modal
    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (cartModal) cartModal.classList.add('open');
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', () => {
            if (cartModal) cartModal.classList.remove('open');
        });
    }

    // Initialize Cart
    updateCart();
});
