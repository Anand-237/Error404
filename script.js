// Star Particle System
const canvas = document.getElementById('starsCanvas');
const ctx = canvas.getContext('2d');

let width, height, stars;

function initCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    stars = [];
    
    // Create stars based on screen size for performance
    const numStars = Math.floor((width * height) / 8000); 
    
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5,
            speed: Math.random() * 0.5 + 0.1,
            opacity: Math.random(),
            flickerRate: Math.random() * 0.05 + 0.01
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, width, height);
    
    stars.forEach(star => {
        // Move star downwards
        star.y += star.speed;
        
        // Reset when it goes out of bounds
        if (star.y > height) {
            star.y = 0;
            star.x = Math.random() * width;
        }
        
        // Flicker effect
        star.opacity += star.flickerRate;
        if (star.opacity > 1 || star.opacity < 0.1) {
            star.flickerRate = -star.flickerRate;
        }
        
        // Draw star
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, Math.min(1, star.opacity))})`;
        ctx.fill();
        ctx.closePath();
    });
    
    requestAnimationFrame(animateStars);
}

// Initialize canvas
initCanvas();
animateStars();

// Handle Resize
window.addEventListener('resize', () => {
    initCanvas();
});

// Parallax Effect on Mouse Move
document.addEventListener('mousemove', (e) => {
    // Only apply parallax if user doesn't prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Calculate relative coordinates from center
    const x = e.clientX - window.innerWidth / 2;
    const y = e.clientY - window.innerHeight / 2;
    
    document.querySelectorAll('.parallax').forEach(layer => {
        const speed = parseFloat(layer.getAttribute('data-speed'));
        const translateX = x * speed;
        const translateY = y * speed;
        
        // Apply transform smoothly
        layer.style.transform = `translate(${translateX}px, ${translateY}px)`;
    });
});

// Mobile Menu Functionality
const mobileMenuOpen = document.getElementById('mobileMenuOpen');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuOpen && mobileMenuClose && mobileMenu) {
    mobileMenuOpen.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    mobileMenuClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
}
