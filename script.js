document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 2. Navbar Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Trigger scroll effect on load in case page is refreshed midway
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    }

    // 3. Intersection Observer for Scroll Animations
    const scrollElements = document.querySelectorAll('.scroll-element, .fade-in-up');

    const elementInView = (el, scrollOffset = 0) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= ((window.innerHeight || document.documentElement.clientHeight) - scrollOffset)
        );
    };

    const displayScrollElement = el => {
        if(el.classList.contains('fade-in-up')) {
            el.classList.add('visible');
        } else {
            el.classList.add('scrolled-in');
        }
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach(el => {
            if (elementInView(el, 50)) {
                displayScrollElement(el);
            }
        });
    };

    // Initial check on load
    handleScrollAnimation();

    // Hook to scroll event
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });
});
