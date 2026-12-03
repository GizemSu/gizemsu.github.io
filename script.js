
(() => {

    'use strict';

    document.documentElement.classList.add('js');

    const links = [
        ...document.querySelectorAll('nav ul a')
    ];

    const sections = [
        ...document.querySelectorAll('main section[id]')
    ];

    const header = document.querySelector('header');

    const progress = document.querySelector('.scroll-progress');

    const menu = document.querySelector('.menu-toggle');

    const navList = document.getElementById('nav-links');

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );


    /* =====================================
       MOBILE MENU
    ===================================== */

    function closeMenu() {

        navList.classList.remove('open');

        menu.setAttribute('aria-expanded', 'false');

    }

    menu.addEventListener('click', () => {

        const open = navList.classList.toggle('open');

        menu.setAttribute('aria-expanded', String(open));

    });

    links.forEach(link => {

        link.addEventListener('click', closeMenu);

    });

    document.addEventListener('keydown', event => {

        if (
            event.key === 'Escape' &&
            navList.classList.contains('open')
        ) {

            closeMenu();

            menu.focus();

        }

    });


    /* =====================================
       SCROLL PROGRESS BAR
       ACTIVE NAVIGATION
    ===================================== */

    let ticking = false;

    function updateScroll() {

        const max =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const scrollPercentage = max > 0
            ? Math.min(1, Math.max(0, window.scrollY / max))
            : 0;

        progress.style.transform =
            `scaleX(${scrollPercentage})`;

        let current = sections[0]?.id;

        const threshold = header.offsetHeight + 90;

        sections.forEach(section => {

            if (
                section.getBoundingClientRect().top <= threshold
            ) {

                current = section.id;

            }

        });

        if (max > 0 && window.scrollY >= max - 8) {

            current = sections.at(-1)?.id;

        }

        links.forEach(link => {

            const active = link.hash === '#' + current;

            link.classList.toggle('active', active);

            if (active) {

                link.setAttribute(
                    'aria-current',
                    'location'
                );

            } else {

                link.removeAttribute('aria-current');

            }

        });

        ticking = false;

    }

    function queueScroll() {

        if (!ticking) {

            ticking = true;

            requestAnimationFrame(updateScroll);

        }

    }

    window.addEventListener(
        'scroll',
        queueScroll,
        { passive: true }
    );

    window.addEventListener(
        'resize',
        queueScroll
    );

    updateScroll();


    /* =====================================
       SCROLL REVEAL ANIMATION
    ===================================== */

    const reveals = document.querySelectorAll('.reveal');

    if (
        'IntersectionObserver' in window &&
        !reduceMotion.matches
    ) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('visible');

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0,
                rootMargin: '0px 0px -24px 0px'
            }

        );

        reveals.forEach(element => {

            observer.observe(element);

        });

    } else {

        reveals.forEach(element => {

            element.classList.add('visible');

        });

    }


    /* =====================================
       PROJECT FILTERING
    ===================================== */

    const filters = [
        ...document.querySelectorAll('[data-filter]')
    ];

    const cards = [
        ...document.querySelectorAll('[data-project]')
    ];

    filters.forEach(button => {

        button.addEventListener('click', () => {

            const filter = button.dataset.filter;

            filters.forEach(item => {

                item.setAttribute(
                    'aria-pressed',
                    String(item === button)
                );

            });

            cards.forEach(card => {

                card.hidden =
                    filter !== 'all' &&
                    card.dataset.project !== filter;

            });

            const count = cards.filter(
                card => !card.hidden
            ).length;

            document.getElementById(
                'filter-status'
            ).textContent =
                `${count} project${count === 1 ? '' : 's'} shown.`;

            queueScroll();

        });

    });


    /* =====================================
       MOUSE FOLLOWING CARD GLOW
    ===================================== */

    if (
        window.matchMedia('(pointer: fine)').matches &&
        !reduceMotion.matches
    ) {

        const interactiveCards =
            document.querySelectorAll(
                '.info-card, .skills-card, .project-card, ' +
                '.resume-card, .contact-card'
            );

        interactiveCards.forEach(card => {

            card.addEventListener('pointermove', event => {

                const rect = card.getBoundingClientRect();

                const mouseX = event.clientX - rect.left;

                const mouseY = event.clientY - rect.top;

                card.style.setProperty(
                    '--mx',
                    `${mouseX}px`
                );

                card.style.setProperty(
                    '--my',
                    `${mouseY}px`
                );

            });

            card.addEventListener('pointerleave', () => {

                card.style.removeProperty('--mx');

                card.style.removeProperty('--my');

            });

        });

    }


    /* =====================================
       VIDEO AND PLACEHOLDER
    ===================================== */

    const video = document.getElementById('pitch-video');

    const placeholder = document.getElementById(
        'video-placeholder'
    );

    if (video && placeholder) {

        const showVideo = () => {

            video.hidden = false;

            placeholder.hidden = true;

        };

        const showPlaceholder = () => {

            video.hidden = true;

            placeholder.hidden = false;

        };

        video.addEventListener(
            'loadedmetadata',
            showVideo
        );

        video.addEventListener(
            'error',
            showPlaceholder
        );

        video.querySelector('source')?.addEventListener(
            'error',
            showPlaceholder
        );

        if (video.readyState >= 1) {

            showVideo();

        }

    }

})();
