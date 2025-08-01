// Number of stars
const STAR_COUNT = 100;

// Create stars and add to body
function createStars() {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < STAR_COUNT; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        randomizeStarPosition(star);
        fragment.appendChild(star);
    }
    document.body.appendChild(fragment);
}

// Randomize position for a star
function randomizeStarPosition(star) {
    star.style.left = `${Math.random() * window.innerWidth}px`;
    star.style.top = `${Math.random() * window.innerHeight}px`;
}

// Randomize all stars' positions
function randomizeAllStars() {
    document.querySelectorAll('.star').forEach(randomizeStarPosition);
}

// Add CSS for stars and blink animation
const style = document.createElement('style');
style.textContent = `
.star {
    position: absolute;
    width: 2px;
    height: 2px;
    background: white;
    border-radius: 50%;
    animation: blink 1.5s infinite;
}
@keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.2; }
}
`;
document.head.appendChild(style);

// Listen for animation iteration to randomize positions
// Hamburger menu for mobile
function createHamburgerMenu() {
    // Create hamburger button
    const hamburger = document.createElement('button');
    hamburger.id = 'hamburger-menu';
    hamburger.innerHTML = '&#9776;'; // Unicode hamburger icon
    document.body.appendChild(hamburger);

    // Create navigation menu
    const navMenu = document.createElement('nav');
    navMenu.id = 'mobile-nav';
    navMenu.innerHTML = `
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    `;
    document.body.appendChild(navMenu);

    // Hide nav by default
    navMenu.style.display = 'none';

    // Toggle nav on hamburger click
    hamburger.addEventListener('click', () => {
        const isVisible = navMenu.style.display === 'block';
        navMenu.style.display = isVisible ? 'none' : 'block';
        // Hide top nav bar if present
        const topNav = document.querySelector('.top-nav');
        if (topNav) topNav.style.display = isVisible ? '' : 'none';
    });

    // Responsive: show hamburger only on mobile
    function handleResize() {
        if (window.innerWidth <= 768) {
            hamburger.style.display = 'block';
            navMenu.style.display = 'none';
            const topNav = document.querySelector('.top-nav');
            if (topNav) topNav.style.display = '';
        } else {
            hamburger.style.display = 'none';
            navMenu.style.display = 'none';
            const topNav = document.querySelector('.top-nav');
            if (topNav) topNav.style.display = '';
        }
    }
    window.addEventListener('resize', handleResize);
    handleResize();

    // Add styles for hamburger and vertical menu
    const menuStyle = document.createElement('style');
    menuStyle.textContent = `
        #hamburger-menu {
            position: fixed;
            top: 16px;
            left: 16px;
            z-index: 1001;
            background: transparent;
            border: none;
            font-size: 2rem;
            cursor: pointer;
        }
        #mobile-nav {
            position: fixed;
            top: 0;
            left: 0;
            width: 200px;
            height: 100vh;
            background: rgba(30, 30, 30, 0.95);
            z-index: 1000;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }
        #mobile-nav ul {
            list-style: none;
            padding: 64px;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 24px;
            align-items: center;
        }
        #mobile-nav li a {
            color: white;
            text-decoration: none;
            font-size: 1.2rem;
        }
    `;
    document.head.appendChild(menuStyle);
}

// Lightbox effect for images
function createLightbox() {
    // Create lightbox elements
    const lightboxOverlay = document.createElement('div');
    lightboxOverlay.id = 'lightbox-overlay';
    lightboxOverlay.style.cssText = `
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(0,0,0,0.8);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 2000;
    `;
    const lightboxImg = document.createElement('img');
    lightboxImg.id = 'lightbox-img';
    lightboxImg.style.cssText = `
        max-width: 90vw;
        max-height: 90vh;
        border-radius: 8px;
        box-shadow: 0 4px 32px rgba(0,0,0,0.7);
    `;
    lightboxOverlay.appendChild(lightboxImg);
    document.body.appendChild(lightboxOverlay);

    // Show lightbox on image click
    document.body.addEventListener('click', function(e) {
        const target = e.target;
        if (target.classList.contains('lightbox-img')) {
            lightboxImg.src = target.src;
            lightboxOverlay.style.display = 'flex';
        }
    });

    // Hide lightbox on overlay click
    lightboxOverlay.addEventListener('click', function() {
        lightboxOverlay.style.display = 'none';
        lightboxImg.src = '';
    });
}

// Initialize lightbox
createLightbox();

// Initialize stars
createStars();
createHamburgerMenu();
createContactFormValidation();