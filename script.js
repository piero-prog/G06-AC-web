document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navbar & Active States
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navbar) {
        window.addEventListener('scroll', () => {
            // Add shadow and background when scrolled
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Highlight nav links based on scroll position
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (scrollY >= (sectionTop - 150)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    // 2. Mobile Menu Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            let icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.replace('bx-menu', 'bx-x');
            } else {
                icon.classList.replace('bx-x', 'bx-menu');
            }
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.querySelector('i').classList.replace('bx-x', 'bx-menu');
            });
        });
    }

    // 3. Fade-Up Animations on Scroll
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    });

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => fadeObserver.observe(el));


    // 4. Acta Document Viewer Zoom Logic
    const docContainer = document.getElementById('doc-container');
    const zoomInBtn = document.getElementById('zoom-in');
    const zoomOutBtn = document.getElementById('zoom-out');
    const zoomResetBtn = document.getElementById('zoom-reset');
    const zoomLevelText = document.getElementById('zoom-level');

    if (docContainer && zoomInBtn && zoomOutBtn) {
        let currentScale = 1.0;
        const scaleStep = 0.2;
        const minScale = 0.4;
        const maxScale = 2.5;

        const updateZoom = () => {
            docContainer.style.transform = `scale(${currentScale})`;
            zoomLevelText.textContent = `${Math.round(currentScale * 100)}%`;
        };

        zoomInBtn.addEventListener('click', () => {
            if (currentScale < maxScale) {
                currentScale += scaleStep;
                updateZoom();
            }
        });

        zoomOutBtn.addEventListener('click', () => {
            if (currentScale > minScale) {
                currentScale -= scaleStep;
                updateZoom();
            }
        });

        zoomResetBtn.addEventListener('click', () => {
            currentScale = 1.0;
            updateZoom();
        });

        // Allow zooming with Mouse Wheel + Ctrl (Standard Canvas behavior)
        const viewerArea = document.querySelector('.viewer-area');
        viewerArea.addEventListener('wheel', (e) => {
            if (e.ctrlKey) {
                e.preventDefault();
                if (e.deltaY < 0) {
                    if (currentScale < maxScale) currentScale += scaleStep;
                } else {
                    if (currentScale > minScale) currentScale -= scaleStep;
                }
                updateZoom();
            }
        }, { passive: false });
    }

});
