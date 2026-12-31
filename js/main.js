/* ============================================
   MAIN JAVASCRIPT - DARK/LIGHT MODE + ANIMATIONS
   ============================================ */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    console.log('JavaScript loaded - Theme toggle ready');
    
    // ============================================
    // DARK/LIGHT MODE TOGGLE
    // ============================================
    
    // Get the theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    
    // Function to apply theme based on saved preference
    function applyTheme() {
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
            console.log('Applied Light Mode from storage');
        } else {
            document.body.classList.remove('light-mode');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
            console.log('Applied Dark Mode from storage');
        }
    }
    
    // Function to toggle theme
    function toggleTheme() {
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
            console.log('Switched to Light Mode');
        } else {
            localStorage.setItem('theme', 'dark');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
            console.log('Switched to Dark Mode');
        }
    }
    
    // Initialize theme on page load
    if (themeToggle) {
        console.log('Theme toggle button found');
        applyTheme();
        themeToggle.addEventListener('click', toggleTheme);
    } else {
        console.log('Theme toggle button NOT found - check your HTML');
    }
    
    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            console.log('Mobile menu toggled');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        });
    });
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(2, 6, 23, 0.98)';
                navbar.style.backdropFilter = 'blur(15px)';
            } else {
                navbar.style.background = 'rgba(2, 6, 23, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            }
            
            // For light mode
            if (document.body.classList.contains('light-mode')) {
                if (window.scrollY > 50) {
                    navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                } else {
                    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                }
            }
        }
    });

    
    const yearElement = document.querySelector('.footer-bottom-content p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2026', currentYear);
    }
    
    // ============================================
    // CLOSE MOBILE MENU ON WINDOW RESIZE
    // ============================================
    
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && navMenu) {
            navMenu.classList.remove('active');
        }
    });
    
    console.log('All animations and features initialized successfully!');
    
});