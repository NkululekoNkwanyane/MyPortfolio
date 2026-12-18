/* ==========================================================================
   Luyanda Nkwanyane — Portfolio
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
        initCertModal();
        initContactForm();
    }

    function setCurrentYear() {
        const el = document.getElementById('currentYear');
        if (el) el.textContent = new Date().getFullYear();
    }

    function initPageLoader() {
        const loader = document.querySelector('.page-loader');
        if (!loader) return;
        if (prefersReducedMotion) { loader.classList.add('is-hidden'); return; }
        requestAnimationFrame(() => loader.classList.add('is-hidden'));
    }

    function initMobileNav() {
        const toggle = document.querySelector('.menu-toggle');
        const nav = document.querySelector('.main-nav');
        if (!toggle || !nav) return;

        const setState = (open) => {
            nav.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
        };

        toggle.addEventListener('click', () => setState(!nav.classList.contains('is-open')));
        nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setState(false)));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) {
                setState(false);
                toggle.focus();
            }
        });
    }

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
                window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                history.replaceState(null, '', href);
            });
        });
    }

    function initActiveSection() {
        const sections = Array.from(document.querySelectorAll('main section[id]'));
        const links = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
        if (!sections.length || !links.length || !('IntersectionObserver' in window)) return;

        const linkMap = new Map();
        links.forEach((link) => linkMap.set(link.getAttribute('href').slice(1), link));

        const setActive = (id) => {
            links.forEach((l) => l.removeAttribute('aria-current'));
            const active = linkMap.get(id);
            if (active) active.setAttribute('aria-current', 'true');
        };

        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }),
            { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
        );
        sections.forEach((section) => observer.observe(section));
    }

    function initBackToTop() {
        const btn = document.querySelector('.back-to-top');
        if (!btn) return;

        const update = () => {
            if (window.pageYOffset > 600) btn.removeAttribute('hidden');
            else btn.setAttribute('hidden', '');
        };
        window.addEventListener('scroll', update, { passive: true });
        update();

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    function initCertModal() {
        const modal = document.getElementById('certModal');
        const title = document.getElementById('certModalTitle');
        const iframe = document.getElementById('certIframe');
        const openNew = document.getElementById('certOpenNew');
        const closeBtn = modal ? modal.querySelector('.cert-modal-close') : null;
        if (!modal || !title || !iframe || !openNew) return;

        document.querySelectorAll('.cert-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const src = btn.getAttribute('data-cert');
                const certTitle = btn.getAttribute('data-title') || 'Certificate';
                if (!src) return;
                title.textContent = certTitle;
                iframe.src = src;
                openNew.href = src;
                if (typeof modal.showModal === 'function') modal.showModal();
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.close();
                iframe.src = '';
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) { modal.close(); iframe.src = ''; }
        });

        modal.addEventListener('close', () => { iframe.src = ''; });
    }

    function initContactForm() {
        const form = document.getElementById('contactForm');
        const status = document.getElementById('formStatus');
        if (!form || !status) return;

        const showError = (field, show) => {
            const errorEl = form.querySelector(`[data-error-for="${field.name}"]`);
            if (errorEl) errorEl.hidden = !show;
            field.setAttribute('aria-invalid', show ? 'true' : 'false');
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const fields = ['name', 'email', 'subject', 'message'].map((n) => form.elements[n]);
            let valid = true;

            fields.forEach((field) => {
                const ok = field.checkValidity() && field.value.trim().length > 0;
                showError(field, !ok);
                if (!ok) valid = false;
            });

            status.hidden = false;
            if (!valid) {
                status.textContent = 'Please fix the highlighted fields.';
                return;
            }

            status.textContent = 'This form is not connected to a live email service yet. Please email luyandankwanyane8@gmail.com directly.';
            form.reset();
        });
    }
})();
