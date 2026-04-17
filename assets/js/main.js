document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navList = document.querySelector('.nav-list');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navList.classList.toggle('active');
            // Add some styles for mobile menu if needed
        });
    }

    // Render Featured Properties on Home Page
    const featuredGrid = document.getElementById('featured-properties');
    if (featuredGrid) {
        const properties = JSON.parse(localStorage.getItem('properties'));
        const featured = properties.slice(0, 3); // Show first 3 as featured
        
        featured.forEach(prop => {
            const card = createPropertyCard(prop);
            featuredGrid.appendChild(card);
        });

        // Home Page Search Button
        const searchBtn = document.querySelector('.hero .btn-primary');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const location = document.getElementById('search-location').value;
                const type = document.getElementById('search-type').value;
                const price = document.getElementById('search-price').value;
                window.location.href = `listings.html?location=${location}&type=${type}&price=${price}`;
            });
        }
    }

    // Render All Properties on Listings Page
    const listingsGrid = document.getElementById('listings-grid');
    if (listingsGrid) {
        const properties = JSON.parse(localStorage.getItem('properties'));
        
        // Check for URL parameters from home page search
        const urlParams = new URLSearchParams(window.location.search);
        const locParam = urlParams.get('location');
        const typeParam = urlParams.get('type');
        const priceParam = urlParams.get('price');

        if (locParam || typeParam || priceParam) {
            if (locParam) document.getElementById('filter-location').value = locParam;
            if (typeParam) document.getElementById('filter-type').value = typeParam;
            if (priceParam) document.getElementById('filter-price').value = priceParam;
            
            // Apply initial filters
            applyFilters();
        } else {
            renderProperties(properties, listingsGrid);
        }

        // Filter Logic
        const filterBtn = document.getElementById('apply-filters');
        if (filterBtn) {
            filterBtn.addEventListener('click', applyFilters);
        }

        function applyFilters() {
            const location = document.getElementById('filter-location').value;
            const type = document.getElementById('filter-type').value;
            const priceRange = document.getElementById('filter-price').value;

            let filtered = properties;
            if (location !== 'all') {
                // Special handling for keywords
                let searchKey = location;
                if (location === 'rizal') searchKey = 'tanay';
                filtered = filtered.filter(p => p.location.toLowerCase().includes(searchKey.toLowerCase()));
            }
            if (type !== 'all') {
                filtered = filtered.filter(p => p.status === type || p.type === type || (type === 'condo' && p.type === 'Condo') || (type === 'house' && p.type === 'House & Lot') || (type === 'preselling' && p.status === 'Pre-selling'));
            }
            if (priceRange !== 'all') {
                filtered = filtered.filter(p => {
                    const priceVal = parseInt(p.price.replace(/[^\d]/g, ''));
                    if (isNaN(priceVal)) return true; // "Contact for Price"
                    if (priceRange === '5-10') return priceVal >= 5000000 && priceVal <= 10000000;
                    if (priceRange === '10-20') return priceVal > 10000000 && priceVal <= 20000000;
                    if (priceRange === '20+') return priceVal > 20000000;
                    return true;
                });
            }
            
            renderProperties(filtered, listingsGrid);
        }
    }

    // Property Details Page Logic
    const detailsContainer = document.getElementById('property-details');
    if (detailsContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const propId = parseInt(urlParams.get('id'));
        const properties = JSON.parse(localStorage.getItem('properties'));
        const prop = properties.find(p => p.id === propId);

        if (prop) {
            renderPropertyDetails(prop, detailsContainer);
        } else {
            detailsContainer.innerHTML = '<div class="container" style="padding: 100px 0; text-align: center;"><h2>Property not found.</h2><a href="listings.html" class="btn btn-primary">Back to Listings</a></div>';
        }
    }

    // Contact Form Submission is handled in calendar.js to manage booking logic and EmailJS integration

    // Global Button Functionality
    document.addEventListener('click', (e) => {
        if (e.target.innerText === 'Inquire Now' || e.target.innerText === 'Book a Viewing') {
            // Redirect to contact page with pre-filled subject if possible
            const propertyTitle = document.querySelector('.property-title')?.innerText || 'Property';
            const action = e.target.innerText;
            window.location.href = `contact.html?subject=${encodeURIComponent(action + ': ' + propertyTitle)}`;
        }
    });

    // Pre-fill subject from URL
    const urlParams = new URLSearchParams(window.location.search);
    const subjectParam = urlParams.get('subject');
    const subjectInput = document.querySelector('input[name="subject"]');
    if (subjectParam && subjectInput) {
        subjectInput.value = subjectParam;
    }

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.property-card, .feature-item, .section-header, .about-content, .about-img').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // Floating Chat Button
    const chatBtn = document.querySelector('.chat-btn');
    if (chatBtn) {
        chatBtn.addEventListener('click', () => {
            window.location.href = 'contact.html';
        });
    }
});

function createPropertyCard(prop) {
    const div = document.createElement('div');
    div.className = 'property-card';
    div.innerHTML = `
        <div class="property-img">
            <img src="${prop.image}" alt="${prop.title}">
            <span class="property-tag">${prop.status}</span>
        </div>
        <div class="property-content">
            <div class="property-price">${prop.price}</div>
            <h3 class="property-title">${prop.title}</h3>
            <div class="property-location"><i data-lucide="map-pin"></i> ${prop.location}</div>
            <div class="property-features">
                <span><i data-lucide="maximize"></i> ${prop.area}</span>
                <span><i data-lucide="bed"></i> ${prop.bedrooms} BR</span>
                <span><i data-lucide="bath"></i> ${prop.bathrooms} BA</span>
            </div>
            <a href="details.html?id=${prop.id}" class="btn btn-primary" style="width: 100%; margin-top: 20px; text-align: center;">View Details</a>
        </div>
    `;
    // Re-initialize icons for the new elements
    setTimeout(() => lucide.createIcons(), 0);
    return div;
}

function renderProperties(props, container) {
    container.innerHTML = '';
    if (props.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 50px;">No properties found matching your criteria.</p>';
        return;
    }
    props.forEach(prop => {
        container.appendChild(createPropertyCard(prop));
    });
}

function renderPropertyDetails(prop, container) {
    container.innerHTML = `
        <div class="details-header">
            <div class="container">
                <h1 class="property-title" style="font-size: 3rem; margin-bottom: 10px;">${prop.title}</h1>
                <p class="property-location" style="font-size: 1.1rem; display: flex; align-items: center; gap: 10px;"><i data-lucide="map-pin"></i> ${prop.location}</p>
            </div>
        </div>
        <div class="container details-grid">
            <div class="details-main">
                <div class="details-gallery">
                    <img src="${prop.image}" alt="${prop.title}" class="main-img" style="width: 100%; border-radius: 5px; box-shadow: var(--shadow);">
                </div>
                <div class="details-info">
                    <h3 style="font-size: 1.8rem; margin: 30px 0 15px; border-bottom: 2px solid var(--primary-color); display: inline-block;">Description</h3>
                    <p style="color: var(--text-light); font-size: 1.1rem; line-height: 1.8;">${prop.description}</p>
                    
                    <h3 style="font-size: 1.8rem; margin: 40px 0 15px; border-bottom: 2px solid var(--primary-color); display: inline-block;">Amenities</h3>
                    <ul class="amenities-list" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 10px;">
                        ${prop.amenities.map(a => `<li style="display: flex; align-items: center; gap: 10px; color: var(--text-light);"><i data-lucide="check-circle" style="color: var(--primary-color); width: 18px;"></i> ${a}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div class="details-sidebar">
                <div class="sidebar-card" style="background: var(--white); padding: 30px; border-radius: 5px; box-shadow: var(--shadow); margin-bottom: 30px; border: 1px solid #eee;">
                    <div class="property-price" style="font-size: 2rem; color: var(--primary-color); font-weight: 700; margin-bottom: 20px;">${prop.price}</div>
                    <div class="sidebar-features" style="margin: 20px 0;">
                        <div class="feature" style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px; color: var(--text-light);"><i data-lucide="maximize" style="color: var(--primary-color);"></i> <span>Area: ${prop.area}</span></div>
                        <div class="feature" style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px; color: var(--text-light);"><i data-lucide="bed" style="color: var(--primary-color);"></i> <span>Bedrooms: ${prop.bedrooms}</span></div>
                        <div class="feature" style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px; color: var(--text-light);"><i data-lucide="bath" style="color: var(--primary-color);"></i> <span>Bathrooms: ${prop.bathrooms}</span></div>
                        <div class="feature" style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px; color: var(--text-light);"><i data-lucide="info" style="color: var(--primary-color);"></i> <span>Status: ${prop.status}</span></div>
                    </div>
                    <button class="btn btn-primary" style="width: 100%; margin-top: 20px;">Inquire Now</button>
                    <button class="btn" style="width: 100%; margin-top: 10px; border: 1px solid var(--primary-color);">Book a Viewing</button>
                </div>
                <div class="sidebar-card" style="background: var(--white); padding: 30px; border-radius: 5px; box-shadow: var(--shadow); margin-bottom: 30px; border: 1px solid #eee;">
                    <h3 style="margin-bottom: 20px;">Location Map</h3>
                    <div class="map-placeholder" style="height: 200px; background: #f9f9f9; border-radius: 5px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #777; gap: 10px; border: 1px dashed #ddd;">
                        <i data-lucide="map" style="width: 40px; height: 40px;"></i>
                        <span style="font-size: 0.9rem;">Google Maps with Street View</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    setTimeout(() => lucide.createIcons(), 0);
}
