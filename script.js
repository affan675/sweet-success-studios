// script.js

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ----- THEME TOGGLE -----
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const themeKey = 'candy-land-theme';

    function applyTheme(themeName) {
        body.setAttribute('data-theme', themeName);
        try {
            localStorage.setItem(themeKey, themeName);
        } catch (e) { /* ignore */ }
        updateToggleUI(themeName);
        // Update aria-pressed
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-pressed', themeName === 'night' ? 'true' : 'false');
        }
    }

    function updateToggleUI(currentTheme) {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('.theme-icon');
        const label = themeToggleBtn.querySelector('.theme-label');
        if (currentTheme === 'night') {
            icon.textContent = '☀️';
            label.textContent = 'Day';
        } else {
            icon.textContent = '🌙';
            label.textContent = 'Night';
        }
    }

    // Load theme: check localStorage, then system preference
    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem(themeKey);
    } catch (e) { /* ignore */ }

    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'night' : 'day');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const current = body.getAttribute('data-theme');
            const next = current === 'day' ? 'night' : 'day';
            applyTheme(next);
        });
    }

    // ----- HAMBURGER MENU -----
    const hamburger = document.getElementById('hamburger-toggle');
    const mainNav = document.getElementById('main-nav');

    if (hamburger && mainNav) {
        hamburger.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isOpen);
        });

        // Close nav when a link is clicked (on mobile)
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ----- DYNAMIC YEAR IN FOOTER -----
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ----- SCROLL REVEAL -----
    const revealItems = document.querySelectorAll(
        '.hero-content, .service-card, .about-text, .about-image, .contact-form, .section-title, .contact-intro'
    );

    // Set initial state (already hidden via CSS)
    // Use Intersection Observer with threshold
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px', // triggers a bit before element enters viewport
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add a staggered delay based on index (optional)
    revealItems.forEach((item, index) => {
        // Delay increases gradually
        const delay = 0.05 * (index % 6); // max ~0.25s
        item.style.transitionDelay = `${delay}s`;
        observer.observe(item);
    });

    // Also reveal any items that might already be visible on load (e.g., hero)
    // We'll immediately check and reveal if they are in view
    setTimeout(() => {
        revealItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            const winHeight = window.innerHeight || document.documentElement.clientHeight;
            if (rect.top < winHeight - 50) {
                item.classList.add('revealed');
                observer.unobserve(item);
            }
        });
    }, 100);

    // ----- OPTIONAL: Resize observer to handle layout shifts? Not needed -----

    console.log('🍭 Sweet Success Studios – fully loaded!');
});