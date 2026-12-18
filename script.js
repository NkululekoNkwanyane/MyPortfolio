/* ==========================================================================
   Luyanda Nkwanyane — Portfolio
   Foundation script: loader, nav, smooth scroll, active section, back-to-top
   ========================================================================== */
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.addEventListener('DOMContentLoaded', init);

    function init() {
        setCurrentYear();
        initPageLoader();
        initMobileNav();
        initSmoothScroll();
        initActiveSection();
        initBackToTop();
    }

    /* ------------------------------------------------------------------
       Footer year
       ------------------------------------------------------------------ */
    function setCurrentYear() {
        const el = document.getElementById('currentYear');
        if (el) el.textContent = new Date().getFullYear();
    }

    /* ------------------------------------------------------------------
       Page loader — subtle fade
       ------------------------------------------------------------------ */
    function initPageLoader() {
        const loader = document.querySelector('.page-loader');
        if (!loader) return;
        if (prefersReducedMotion) {
            loader.classList.add('is-hidden');
            return;
        }
        requestAnimationFrame(() => {
            loader.classList.add('is-hidden');
        });
    }

    /* ------------------------------------------------------------------
       Mobile navigation
       ------------------------------------------------------------------ */
    function initMobileNav() {
        const toggle = document.querySelector('.menu-toggle');
        const nav = document.querySelector('.main-nav');
        if (!toggle || !nav) return;

        const setState = (open) => {
            nav.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
        };

        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.contains('is-open');
            setState(!isOpen);
        });

        nav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setState(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) {
                setState(false);
                toggle.focus();
            }
        });
    }

    /* ------------------------------------------------------------------
       Smooth scroll with fixed header offset
       ------------------------------------------------------------------ */
    function initSmoothScroll() {
        const header = document.querySelector('.site-header');
        const headerOffset = header ? header.offsetHeight + 16 : 0;

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (!href || href === '#') return;
                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();
                const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top,
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
                history.replaceState(null, '', href);
            });
        });
    }

    /* ------------------------------------------------------------------
       Active section indication
       ------------------------------------------------------------------ */
    function initActiveSection() {
        const sections = Array.from(document.querySelectorAll('main section[id]'));
        const links = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
        if (!sections.length || !links.length || !('IntersectionObserver' in window)) return;

        const linkMap = new Map();
        links.forEach((link) => {
            const id = link.getAttribute('href').slice(1);
            linkMap.set(id, link);
        });

        const setActive = (id) => {
            links.forEach((l) => l.removeAttribute('aria-current'));
            const active = linkMap.get(id);
            if (active) active.setAttribute('aria-current', 'true');
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
        );

        sections.forEach((section) => observer.observe(section));
    }

    /* ------------------------------------------------------------------
       Back to top
       ------------------------------------------------------------------ */
    function initBackToTop() {
        const btn = document.querySelector('.back-to-top');
        if (!btn) return;

        const showFrom = 600;
        const update = () => {
            const shouldShow = window.pageYOffset > showFrom;
            if (shouldShow) btn.removeAttribute('hidden');
            else btn.setAttribute('hidden', '');
        };

        window.addEventListener('scroll', update, { passive: true });
        update();

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });
    }
})();
