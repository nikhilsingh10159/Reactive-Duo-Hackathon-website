(() => {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        lucide.createIcons();
        initLoader();
        initCursor();
        initNavbar();
        initGalaxyBackground();
        initScrollProgress();
        initCountdown();
        initFAQ();
        initForm();
        initBackToTop();
        initMagneticButtons();
        initParallaxHero();
        initContributionGrid();
        initProgressBars();
        initCardGlow();
        initStickyCta();
        initChatbot();
        initRipple();
        initHighlightCounters();
        gsap.registerPlugin(ScrollTrigger);
    });

    function initLoader() {
        const loader = document.getElementById('loader');
        if (!loader) return;
        const start = () => {
            loader.classList.add('hidden');
            document.body.style.overflow = '';
            setTimeout(() => {
                animateHero();
                initScrollAnimations();
                initVanillaTilt();
                initTextScramble();
            }, 300);
        };
        if (document.readyState === 'complete') setTimeout(start, 2200);
        else window.addEventListener('load', () => setTimeout(start, 2200));
    }

    function initGalaxyBackground() {
        const canvas = document.getElementById('galaxyCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let w, h, stars = [], mouse = { x: -1000, y: -1000 };
        const STAR_COUNT = 280;
        const COLORS = ['#a855f7', '#c084fc', '#22d3ee', '#ec4899', '#6366f1', '#818cf8', '#ffffff'];

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        for (let i = 0; i < STAR_COUNT; i++) {
            stars.push({
                x: Math.random() * w, y: Math.random() * h,
                r: Math.random() * 1.8 + 0.3,
                vx: (Math.random() - 0.5) * 0.15,
                vy: (Math.random() - 0.5) * 0.15,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                alpha: Math.random() * 0.6 + 0.2,
                pulse: Math.random() * Math.PI * 2
            });
        }

        document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

        function draw() {
            ctx.clearRect(0, 0, w, h);
            const time = Date.now() * 0.001;
            stars.forEach(s => {
                s.x += s.vx; s.y += s.vy;
                if (s.x < 0) s.x = w; if (s.x > w) s.x = 0;
                if (s.y < 0) s.y = h; if (s.y > h) s.y = 0;


                const dx = s.x - mouse.x, dy = s.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    const force = (150 - dist) / 150 * 0.8;
                    s.x += (dx / dist) * force;
                    s.y += (dy / dist) * force;
                }

                const a = s.alpha * (0.6 + 0.4 * Math.sin(time * 1.5 + s.pulse));
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = s.color;
                ctx.globalAlpha = a;
                ctx.fill();


                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
                const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3);
                grad.addColorStop(0, s.color);
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.globalAlpha = a * 0.15;
                ctx.fill();
            });


            ctx.globalAlpha = 1;
            for (let i = 0; i < stars.length; i++) {
                for (let j = i + 1; j < stars.length; j++) {
                    const dx = stars[i].x - stars[j].x;
                    const dy = stars[i].y - stars[j].y;
                    const d = Math.sqrt(dx * dx + dy * dy);
                    if (d < 100) {
                        ctx.beginPath();
                        ctx.moveTo(stars[i].x, stars[i].y);
                        ctx.lineTo(stars[j].x, stars[j].y);
                        ctx.strokeStyle = `rgba(168, 85, 247, ${0.04 * (1 - d / 100)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            ctx.globalAlpha = 1;
            requestAnimationFrame(draw);
        }
        draw();
    }

    function animateHero() {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo('#heroBadge', { opacity: 0, y: 20, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.6 });
        tl.fromTo('.title-line', { opacity: 0, y: 40, rotateX: -15 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.7, stagger: 0.15 }, '-=0.3');
        tl.add(() => initTypewriter(), '-=0.2');
        tl.fromTo('#heroDesc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4');
        tl.fromTo('#heroActions', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.3');
        tl.fromTo('#heroStats', { opacity: 0, y: 30, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.6 }, '-=0.2');
        tl.add(() => animateCounters(), '-=0.3');
        tl.fromTo('#scrollIndicator', { opacity: 0 }, { opacity: 0.5, duration: 0.8 }, '-=0.3');
    }

    function initTypewriter() {
        const el = document.getElementById('heroSlogan');
        if (!el) return;
        const text = el.textContent;
        el.textContent = '';
        el.style.opacity = '1';
        const cursor = document.createElement('span');
        cursor.className = 'typewriter-cursor';
        el.appendChild(cursor);
        let i = 0;
        function type() {
            if (i < text.length) {
                el.insertBefore(document.createTextNode(text.charAt(i)), cursor);
                i++;
                setTimeout(type, 35);
            } else {
                setTimeout(() => { cursor.style.animation = 'none'; cursor.style.opacity = '0'; cursor.style.transition = 'opacity 0.5s'; }, 2000);
            }
        }
        type();
    }

    function initTextScramble() {
        const chars = '!<>-_\\/[]{}—=+*^?#_ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        document.querySelectorAll('.section-label').forEach(label => {
            const orig = label.textContent;
            ScrollTrigger.create({ trigger: label, start: 'top 85%', once: true, onEnter: () => scramble(label, orig, chars) });
        });
    }
    function scramble(el, target, chars) {
        let iter = 0; const max = target.length * 3;
        const iv = setInterval(() => {
            el.textContent = target.split('').map((c, i) => i < iter / 3 ? target[i] : chars[Math.floor(Math.random() * chars.length)]).join('');
            iter++;
            if (iter >= max) { el.textContent = target; clearInterval(iv); }
        }, 30);
    }

    function animateCounters() {
        document.querySelectorAll('.stat-number[data-count]').forEach(c => {
            const t = parseInt(c.dataset.count);
            const o = { val: 0 };
            gsap.to(o, { val: t, duration: 2, ease: 'power2.out', onUpdate: () => c.textContent = Math.floor(o.val), onComplete: () => c.textContent = t });
        });
    }

    function initScrollAnimations() {
        document.querySelectorAll('[data-animate]').forEach(el => {
            gsap.fromTo(el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true, onEnter: () => el.classList.add('animated') } });
        });
        gsap.utils.toArray('.feature-card').forEach((c, i) => {
            gsap.fromTo(c, { opacity: 0, y: 60, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, delay: i * 0.1, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 88%', once: true, onEnter: () => c.classList.add('animated') } });
        });
        gsap.utils.toArray('.track-card').forEach((c, i) => {
            gsap.fromTo(c, { opacity: 0, x: i % 2 === 0 ? -40 : 40, y: 30 }, { opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 85%', once: true, onEnter: () => c.classList.add('animated') } });
        });
        gsap.utils.toArray('.timeline-item').forEach((item, i) => {
            gsap.fromTo(item, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, delay: i * 0.08, ease: 'power2.out', scrollTrigger: { trigger: item, start: 'top 85%', once: true, onEnter: () => item.classList.add('animated') } });
        });
        gsap.utils.toArray('.prize-card').forEach((c, i) => {
            gsap.fromTo(c, { opacity: 0, scale: 0.85, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, delay: i * 0.15, ease: 'back.out(1.4)', scrollTrigger: { trigger: c, start: 'top 85%', once: true, onEnter: () => c.classList.add('animated') } });
        });
        gsap.utils.toArray('.spec-card').forEach((c, i) => {
            gsap.fromTo(c, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.5, delay: i * 0.06, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 88%', once: true, onEnter: () => c.classList.add('animated') } });
        });
        gsap.utils.toArray('.section-header').forEach(h => {
            gsap.fromTo(h, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 80%', once: true, onEnter: () => h.classList.add('animated') } });
        });
    }

    function initCursor() {
        if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
        const dot = document.getElementById('cursorDot');
        const ring = document.getElementById('cursorRing');
        const spotlight = document.getElementById('cursorSpotlight');
        if (!dot || !ring) return;
        let mx = -100, my = -100, rx = -100, ry = -100;

        document.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            dot.style.left = mx + 'px'; dot.style.top = my + 'px';
            if (spotlight) { spotlight.style.left = mx + 'px'; spotlight.style.top = my + 'px'; }
        });

        function loop() {
            rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
            ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
            requestAnimationFrame(loop);
        }
        loop();

        const selectors = 'a, button, .feature-card, .track-card, .faq-question, .spec-card, .prize-card, .social-link, .bonus-tag, .nav-cta, .btn-primary, .btn-outline, .btn-submit, .back-to-top, .contrib-cell';
        document.addEventListener('mouseover', e => { if (e.target.closest(selectors)) { ring.classList.add('hover'); dot.classList.add('hover'); } });
        document.addEventListener('mouseout', e => { if (e.target.closest(selectors)) { ring.classList.remove('hover'); dot.classList.remove('hover'); } });
        document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; if (spotlight) spotlight.style.opacity = '0'; });
        document.addEventListener('mouseenter', () => { dot.style.opacity = ''; ring.style.opacity = ''; if (spotlight) spotlight.style.opacity = ''; });
    }

    function initMagneticButtons() {
        if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
        document.querySelectorAll('[data-magnetic]').forEach(btn => {
            btn.addEventListener('mousemove', e => {
                const r = btn.getBoundingClientRect();
                const x = e.clientX - r.left - r.width / 2;
                const y = e.clientY - r.top - r.height / 2;
                gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.4, ease: 'power2.out' });
            });
            btn.addEventListener('mouseleave', () => { gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.5)' }); });
        });
    }

    function initCardGlow() {
        document.querySelectorAll('.feature-card, .track-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mouse-x', (e.clientX - r.left) + 'px');
                card.style.setProperty('--mouse-y', (e.clientY - r.top) + 'px');
            });
        });
    }

    function initParallaxHero() {
        const glow = document.querySelector('.hero-glow');
        const content = document.querySelector('.hero-content');
        const hero = document.querySelector('.hero');
        if (!glow || !content || !hero) return;
        hero.addEventListener('mousemove', e => {
            const r = hero.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(glow, { x: x * 100, y: y * 100, duration: 1.2, ease: 'power2.out' });
            gsap.to(content, { x: x * -15, y: y * -10, duration: 1, ease: 'power2.out' });
        });
        hero.addEventListener('mouseleave', () => { gsap.to([glow, content], { x: 0, y: 0, duration: 1, ease: 'power3.out' }); });
    }

    function initNavbar() {
        const navbar = document.getElementById('navbar');
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        if (!navbar) return;
        let lastY = 0;
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
            if (window.scrollY > 500) {
                if (window.scrollY > lastY + 10) navbar.style.transform = 'translateX(-50%) translateY(-120%)';
                else if (window.scrollY < lastY - 10) navbar.style.transform = 'translateX(-50%) translateY(0)';
            } else { navbar.style.transform = 'translateX(-50%) translateY(0)'; }
            lastY = window.scrollY;
        });
        if (hamburger && mobileMenu) {
            hamburger.addEventListener('click', () => { hamburger.classList.toggle('active'); mobileMenu.classList.toggle('open'); });
            document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => { hamburger.classList.remove('active'); mobileMenu.classList.remove('open'); }));
        }
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', e => { const t = document.querySelector(link.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
        });
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        window.addEventListener('scroll', () => {
            let cur = '';
            sections.forEach(s => { if (window.scrollY >= s.offsetTop - 150) cur = s.getAttribute('id'); });
            navLinks.forEach(l => { const active = l.getAttribute('href') === '#' + cur; l.style.opacity = active ? '1' : ''; l.style.color = active ? '#fff' : ''; });
        });
    }

    function initScrollProgress() {
        const bar = document.getElementById('scrollProgress');
        if (!bar) return;
        window.addEventListener('scroll', () => { bar.style.width = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100 + '%'; });
    }

    function initFAQ() {
        document.querySelectorAll('.faq-question').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.faq-item');
                const answer = item.querySelector('.faq-answer');
                const active = item.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(fi => { fi.classList.remove('active'); fi.querySelector('.faq-answer').style.maxHeight = null; fi.querySelector('.faq-question').setAttribute('aria-expanded', 'false'); });
                if (!active) { item.classList.add('active'); answer.style.maxHeight = answer.scrollHeight + 24 + 'px'; btn.setAttribute('aria-expanded', 'true'); }
            });
        });
    }

    function initCountdown() {
        const deadline = new Date('2026-04-15T23:59:59').getTime();
        function update() {
            const diff = deadline - Date.now();
            if (diff <= 0) { ['days', 'hours', 'mins', 'secs'].forEach(id => { const el = document.getElementById('countdown-' + id); if (el) el.textContent = '00'; }); return; }
            const d = Math.floor(diff / 86400000), h = Math.floor((diff % 86400000) / 3600000), m = Math.floor((diff % 3600000) / 60000), s = Math.floor((diff % 60000) / 1000);
            const els = { days: document.getElementById('countdown-days'), hours: document.getElementById('countdown-hours'), mins: document.getElementById('countdown-mins'), secs: document.getElementById('countdown-secs') };
            if (els.days) els.days.textContent = String(d).padStart(2, '0');
            if (els.hours) els.hours.textContent = String(h).padStart(2, '0');
            if (els.mins) els.mins.textContent = String(m).padStart(2, '0');
            if (els.secs) { els.secs.textContent = String(s).padStart(2, '0'); gsap.fromTo(els.secs, { scale: 1.05 }, { scale: 1, duration: 0.3, ease: 'power2.out' }); }
        }
        update(); setInterval(update, 1000);
    }

    function initForm() {
        const form = document.getElementById('registrationForm');
        const submitBtn = document.getElementById('submitBtn');
        const formSuccess = document.getElementById('formSuccess');
        if (!form) return;
        const validators = {
            'reg-name': v => v.trim().length >= 2 ? '' : 'Name must be at least 2 characters',
            'reg-email': v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address',
            'reg-phone': v => /^[\+]?[\d\s\-\(\)]{7,15}$/.test(v) ? '' : 'Enter a valid phone number',
            'reg-college': v => v.trim().length >= 2 ? '' : 'Enter your college name',
            'reg-year': v => v ? '' : 'Select your year of study',
            'reg-track': v => v ? '' : 'Select a track'
        };
        Object.keys(validators).forEach(id => {
            const input = document.getElementById(id); if (!input) return;
            const group = input.closest('.form-group');
            if (group && !group.querySelector('.form-error-msg')) {
                const err = document.createElement('div'); err.className = 'form-error-msg'; err.id = id + '-error'; group.appendChild(err);
            }
        });
        Object.keys(validators).forEach(id => {
            const input = document.getElementById(id); if (!input) return;
            input.addEventListener('blur', () => validateField(id, input.value, validators[id]));
            input.addEventListener('input', () => { input.classList.remove('input-error'); const e = document.getElementById(id + '-error'); if (e) e.classList.remove('visible'); });
        });
        function validateField(id, val, fn) {
            const input = document.getElementById(id); const errEl = document.getElementById(id + '-error'); const msg = fn(val);
            if (msg) { input.classList.add('input-error'); input.classList.remove('input-success'); if (errEl) { errEl.textContent = msg; errEl.classList.add('visible'); } return false; }
            else { input.classList.remove('input-error'); input.classList.add('input-success'); if (errEl) errEl.classList.remove('visible'); return true; }
        }
        form.addEventListener('submit', e => {
            e.preventDefault();
            let ok = true;
            Object.entries(validators).forEach(([id, fn]) => { const inp = document.getElementById(id); if (inp && !validateField(id, inp.value, fn)) ok = false; });
            const chk = document.getElementById('reg-agree');
            if (chk && !chk.checked) { ok = false; gsap.fromTo(chk.closest('.form-checkbox'), { x: -5 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' }); }
            if (!ok) { gsap.fromTo(submitBtn, { x: -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' }); return; }
            submitBtn.classList.add('loading'); submitBtn.disabled = true;
            setTimeout(() => {
                form.style.display = 'none'; formSuccess.classList.add('show'); submitBtn.classList.remove('loading');
                gsap.fromTo(formSuccess, { opacity: 0, scale: 0.8, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)' });
                fireConfetti();
            }, 2000);
        });
    }

    function fireConfetti() {
        if (typeof confetti === 'undefined') return;
        const p = ['#a855f7', '#c084fc', '#22d3ee', '#ec4899', '#6366f1', '#ffffff'];
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: p, gravity: 0.8, scalar: 1.2 });
        setTimeout(() => { confetti({ particleCount: 50, angle: 60, spread: 55, origin: { x: 0, y: 0.6 }, colors: p }); confetti({ particleCount: 50, angle: 120, spread: 55, origin: { x: 1, y: 0.6 }, colors: p }); }, 300);
        setTimeout(() => { confetti({ particleCount: 30, spread: 100, origin: { y: 0.3 }, colors: p, shapes: ['star'], scalar: 1.5 }); }, 600);
    }

    function initBackToTop() {
        const btn = document.getElementById('backToTop'); if (!btn) return;
        window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 600));
        btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    function initVanillaTilt() {
        if (typeof VanillaTilt === 'undefined' || 'ontouchstart' in window) return;
        document.querySelectorAll('[data-tilt]').forEach(el => {
            VanillaTilt.init(el, { max: 6, speed: 400, glare: true, 'max-glare': 0.1, scale: 1.02, perspective: 1200 });
        });
    }

    function initContributionGrid() {
        const grid = document.getElementById('contribGrid'); if (!grid) return;
        const cells = 140;
        for (let i = 0; i < cells; i++) {
            const cell = document.createElement('div');
            cell.className = 'contrib-cell';
            const r = Math.random();
            if (r > 0.7) cell.classList.add('level-' + Math.ceil(Math.random() * 4));
            grid.appendChild(cell);
        }

        ScrollTrigger.create({
            trigger: grid, start: 'top 85%', once: true,
            onEnter: () => {
                gsap.fromTo(grid.children, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, stagger: 0.008, ease: 'back.out(1.5)' });
            }
        });
    }

    function initProgressBars() {
        document.querySelectorAll('.progress-bar-fill').forEach(bar => {
            const w = bar.dataset.width;
            ScrollTrigger.create({
                trigger: bar, start: 'top 90%', once: true,
                onEnter: () => { bar.style.width = w + '%'; }
            });
        });
    }

    function initStickyCta() {
        const cta = document.getElementById('stickyCta');
        const regSection = document.getElementById('register');
        if (!cta) return;
        window.addEventListener('scroll', () => {
            const pastHero = window.scrollY > 700;
            const nearReg = regSection && regSection.getBoundingClientRect().top < window.innerHeight;
            cta.classList.toggle('visible', pastHero && !nearReg);
        });
    }

    function initRipple() {
        document.querySelectorAll('.btn-primary, .btn-submit, .btn-outline, .sticky-cta-btn').forEach(btn => {
            btn.addEventListener('click', function (e) {
                const r = this.getBoundingClientRect();
                const ripple = document.createElement('span');
                ripple.className = 'btn-ripple';
                ripple.style.left = (e.clientX - r.left) + 'px';
                ripple.style.top = (e.clientY - r.top) + 'px';
                this.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            });
        });
    }

    function initHighlightCounters() {
        document.querySelectorAll('.highlight-num[data-count]').forEach(el => {
            ScrollTrigger.create({
                trigger: el, start: 'top 85%', once: true,
                onEnter: () => {
                    const t = parseInt(el.dataset.count);
                    const o = { val: 0 };
                    gsap.to(o, { val: t, duration: 2.5, ease: 'power2.out', onUpdate: () => el.textContent = Math.floor(o.val), onComplete: () => el.textContent = t });
                }
            });
        });
    }

    function initChatbot() {
        const toggle = document.getElementById('chatbotToggle');
        const panel = document.getElementById('chatbotPanel');
        const closeBtn = document.getElementById('chatbotClose');
        const input = document.getElementById('chatbotInput');
        const sendBtn = document.getElementById('chatbotSend');
        const messages = document.getElementById('chatbotMessages');
        if (!toggle || !panel || !input) return;


        const GEMINI_API_KEY = 'AIzaSyCa2aEqaYbchuH-3DNLMWEBPx1q2KcJnfs';
        const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

        const SYSTEM_CONTEXT = `You are the Reactiveon Hackathon AI assistant. You ONLY answer questions about this hackathon event. Be friendly, concise, and use emojis.

Event Details:
- Name: Reactiveon Hackathon 2026
- Tagline: Where Innovation Meets Reaction
- Dates: April 20-22, 2026 (48 hours non-stop)
- Mode: Hybrid (Online + Offline)
- Registration Fee: FREE
- Team Size: 2-4 members (solo registration allowed, team formation on April 18)
- Eligibility: All college students (undergrad + postgrad)
- Prize Pool: ₹5,00,000+ (1st: ₹2,50,000, 2nd: ₹1,00,000, 3rd: ₹50,000)
- Tracks: AI/ML, Web3/Blockchain, Health & Wellness, Sustainability/CleanTech, Gaming/XR, Open Innovation
- Perks: Free food, swag, certificates, cloud credits, mentorship
- Special Awards: Best UI/UX, Best AI, Most Innovative, People's Choice, Best Freshman Team
- 50+ mentors from Google, Microsoft, Meta, Amazon, Stripe, OpenAI
- Workshops on AI, Cloud, Design Thinking before the hackathon
- Projects must be built from scratch during the event
- Open source libraries and APIs are allowed
- Contact: hello@reactiveon.dev, Discord community
- Code of Conduct and Terms & Conditions are on the website

If someone asks something not related to the hackathon, politely redirect them to hackathon topics.`;

        let conversationHistory = [];
        let apiAvailable = true;

        toggle.addEventListener('click', () => {
            panel.classList.toggle('open');
            if (panel.classList.contains('open')) input.focus();
        });
        closeBtn.addEventListener('click', () => panel.classList.remove('open'));

        function addMsg(text, type) {
            const div = document.createElement('div');
            div.className = 'chat-msg ' + type;
            div.textContent = text;
            messages.appendChild(div);
            messages.scrollTop = messages.scrollHeight;
            return div;
        }

        async function sendMessage() {
            const text = input.value.trim();
            if (!text) return;
            input.value = '';
            addMsg(text, 'user');
            const typingEl = addMsg('Thinking...', 'bot typing');

            conversationHistory.push({ role: 'user', parts: [{ text }] });

            if (!apiAvailable || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
                await simulateTypingDelay();
                typingEl.remove();
                addMsg(getSmartAnswer(text), 'bot');
                return;
            }

            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 12000);

                const res = await fetch(GEMINI_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-goog-api-key': GEMINI_API_KEY
                    },
                    body: JSON.stringify({
                        system_instruction: { parts: [{ text: SYSTEM_CONTEXT }] },
                        contents: conversationHistory
                    }),
                    signal: controller.signal
                });

                clearTimeout(timeoutId);

                if (!res.ok) {
                    let errorDetail = '';
                    try { const errBody = await res.json(); errorDetail = errBody?.error?.message || ''; } catch(_) {}
                    console.warn('Gemini API error:', res.status, errorDetail);
                    if (res.status === 429 || res.status === 403) {
                        apiAvailable = false;
                    }
                    throw new Error('API_ERROR');
                }

                const data = await res.json();
                const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I couldn\'t process that. Try again!';
                conversationHistory.push({ role: 'model', parts: [{ text: reply }] });
                typingEl.remove();
                addMsg(reply, 'bot');
            } catch (err) {
                typingEl.remove();
                console.warn('Chatbot fallback mode:', err.message);
                addMsg(getSmartAnswer(text), 'bot');
            }
        }

        function simulateTypingDelay() {
            return new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 600));
        }

        function getSmartAnswer(q) {
            q = q.toLowerCase().trim();


            if (/^(hi|hello|hey|hii+|hola|yo|sup|greetings|good\s*(morning|afternoon|evening)|namaste)/i.test(q)) {
                return '👋 Hey there! Welcome to Reactiveon 2026! I\'m your hackathon assistant. Ask me anything about dates, prizes, tracks, registration, team formation, or mentorship! ⚡';
            }


            if (/^(thanks|thank\s*you|thx|bye|goodbye|see\s*you|cya|cheers)/i.test(q)) {
                return '😊 You\'re welcome! Good luck at Reactiveon 2026 — see you at the hackathon! 🚀';
            }


            if (q.includes('what is') && (q.includes('reactiveon') || q.includes('hackathon')) || q.includes('tell me about') || q.includes('about this')) {
                return '⚡ Reactiveon 2026 is a 48-hour hybrid hackathon (April 20-22) for college students! Build innovative projects across 6 tracks, win from a ₹5,00,000+ prize pool, get mentored by experts from Google, Microsoft & Meta, and enjoy free food, swag & certificates. It\'s completely FREE to register! 🎉';
            }


            if (q.includes('date') || q.includes('when') || q.includes('schedule') || q.includes('timeline') || q.includes('starts') || q.includes('how long') || q.includes('duration') || q.includes('time')) {
                return '📅 Reactiveon runs April 20-22, 2026 — a full 48-hour non-stop hackathon! Team formation happens on April 18. Pre-hackathon workshops will be held before the event. Mark your calendar! 🗓️';
            }


            if (q.includes('free') || q.includes('cost') || q.includes('fee') || q.includes('price') || q.includes('pay') || q.includes('charge') || q.includes('money')) {
                return '🎉 Reactiveon is completely FREE! Zero registration fee. Plus you get free food, swag (t-shirts, stickers), cloud credits, and certificates just for participating! 💰';
            }


            if (q.includes('team') || q.includes('solo') || q.includes('member') || q.includes('group') || q.includes('partner') || q.includes('alone') || q.includes('individual')) {
                return '👥 Teams of 2-4 members! Don\'t have a team? No worries — register solo and join our team formation event on April 18 to find teammates with matching skills. You can also form cross-college teams! 🤝';
            }


            if (q.includes('prize') || q.includes('win') || q.includes('reward') || q.includes('award') || q.includes('cash') || q.includes('amount') || q.includes('trophy')) {
                return '🏆 ₹5,00,000+ total prize pool!\n🥇 1st Place: ₹2,50,000\n🥈 2nd Place: ₹1,00,000\n🥉 3rd Place: ₹50,000\n⭐ Special Awards: Best UI/UX, Best AI, Most Innovative, People\'s Choice, and Best Freshman Team — each with exclusive prizes!';
            }


            if (q.includes('track') || q.includes('domain') || q.includes('theme') || q.includes('categor') || q.includes('topic') || q.includes('area') || q.includes('build what')) {
                return '🎯 6 exciting tracks to choose from:\n🤖 AI/ML — Intelligent solutions\n🔗 Web3/Blockchain — Decentralized apps\n🏥 Health & Wellness — MedTech innovation\n🌱 Sustainability/CleanTech — Green solutions\n🎮 Gaming/XR — Immersive experiences\n💡 Open Innovation — Anything goes!\nPick the one that excites you most!';
            }


            if (q.includes('eligib') || q.includes('who can') || q.includes('participate') || q.includes('join') || q.includes('requirement') || q.includes('student') || q.includes('qualify') || q.includes('age')) {
                return '🎓 Any college student can participate — undergraduate or postgraduate from any discipline! No prior coding experience is required. Whether you\'re a first-year or final-year student, freshers are especially welcomed! 💪';
            }


            if (q.includes('register') || q.includes('sign up') || q.includes('apply') || q.includes('enroll') || q.includes('form') || q.includes('how to join')) {
                return '📝 Registration is super easy!\n1️⃣ Scroll down to the "Register" section on this page\n2️⃣ Fill in your details (name, email, college, track)\n3️⃣ Submit — that\'s it!\nOr click the "Register Now" / "Join the Hackathon" button in the navbar. It\'s 100% free! 🚀';
            }


            if (q.includes('mentor') || q.includes('judge') || q.includes('expert') || q.includes('speaker') || q.includes('guide') || q.includes('industry')) {
                return '🧑‍💼 We have 50+ incredible mentors from top companies!\n🔵 Google • Microsoft • Meta\n🟡 Amazon • Stripe • OpenAI\nThey\'ll guide you throughout the hackathon with 1-on-1 sessions, workshops, and technical advice. Industry-grade mentorship! 🌟';
            }


            if (q.includes('food') || q.includes('swag') || q.includes('perk') || q.includes('goodies') || q.includes('t-shirt') || q.includes('sticker') || q.includes('merch')) {
                return '🎁 Amazing perks for ALL participants:\n🍕 Free food & beverages throughout\n👕 Exclusive Reactiveon t-shirts\n✨ Premium sticker packs\n☁️ Cloud credits (AWS/GCP/Azure)\n📜 Certificates of participation\n🎓 LinkedIn-worthy experience! No one goes home empty-handed!';
            }


            if (q.includes('contact') || q.includes('email') || q.includes('support') || q.includes('reach') || q.includes('discord') || q.includes('social') || q.includes('connect')) {
                return '📧 Get in touch with us:\n✉️ Email: hello@reactiveon.dev\n💬 Discord: Join our community server (link on the website)\n📱 Follow us on social media for updates!\nWe typically respond within 24 hours. 😊';
            }


            if (q.includes('rule') || q.includes('code of conduct') || q.includes('guideline') || q.includes('policy') || q.includes('regulation') || q.includes('allowed') || q.includes('cheat')) {
                return '📋 Key rules:\n✅ Projects must be built from scratch during the event\n✅ Open source libraries & APIs are allowed\n✅ All team members must be registered\n❌ No pre-built projects\n❌ No plagiarism\nFull Code of Conduct and Terms are linked in the footer and registration form.';
            }


            if (q.includes('location') || q.includes('where') || q.includes('venue') || q.includes('mode') || q.includes('online') || q.includes('offline') || q.includes('hybrid') || q.includes('virtual') || q.includes('in person') || q.includes('remote')) {
                return '📍 Reactiveon is a Hybrid hackathon!\n🌐 Online: Participate from anywhere\n🏢 Offline: In-person venue details shared after registration\nBoth modes get equal access to mentors, workshops, and prizes. Choose whatever works best for you! 🎯';
            }

            // Workshops / learn / sessions / pre-event
            if (q.includes('workshop') || q.includes('learn') || q.includes('session') || q.includes('pre-event') || q.includes('training') || q.includes('tutorial') || q.includes('bootcamp')) {
                return '📚 Pre-hackathon workshops include:\n🤖 AI & Machine Learning fundamentals\n☁️ Cloud computing & deployment\n🎨 Design Thinking & UI/UX\nThese sessions help you prepare and level up your skills before the main event! All workshops are free for registered participants. 💡';
            }

            // Tech stack / language / tools / what to use
            if (q.includes('tech') || q.includes('language') || q.includes('tool') || q.includes('framework') || q.includes('stack') || q.includes('python') || q.includes('javascript') || q.includes('react')) {
                return '🛠️ Use any tech stack you love! There are no restrictions on:\n💻 Programming languages (Python, JS, Java, etc.)\n📦 Frameworks (React, Flutter, Django, etc.)\n🔧 Tools & platforms\n📚 Open source libraries & APIs\nJust make sure your project is built from scratch during the event! 🚀';
            }

            // Submission / demo / judging / criteria / evaluate
            if (q.includes('submit') || q.includes('demo') || q.includes('judging') || q.includes('criteria') || q.includes('evaluat') || q.includes('present') || q.includes('pitch')) {
                return '🎤 At the end of 48 hours, you\'ll:\n1️⃣ Submit your project with a demo video\n2️⃣ Present a 5-minute pitch to judges\n📊 Judging criteria: Innovation, Technical Complexity, Design/UX, Impact, and Presentation. Special awards recognize outstanding achievements in specific areas! 🏅';
            }

            // Sponsors / partners / backed by
            if (q.includes('sponsor') || q.includes('partner') || q.includes('backed') || q.includes('supported') || q.includes('organized')) {
                return '🤝 Reactiveon is backed by amazing sponsors and partners from the tech industry! Our sponsors provide the prize pool, cloud credits, mentorship, and resources. Want to sponsor? Reach out at hello@reactiveon.dev! 💼';
            }

            // Certificate / proof / resume / linkedin
            if (q.includes('certificate') || q.includes('proof') || q.includes('resume') || q.includes('linkedin') || q.includes('portfolio') || q.includes('credential')) {
                return '📜 All participants receive:\n🎖️ Official Certificate of Participation\n🏆 Winner certificates with special recognition\n🔗 LinkedIn-worthy achievement\n💼 Great addition to your resume & portfolio\nParticipation in a national hackathon stands out to recruiters! ⭐';
            }

            // Accommodation / stay / travel
            if (q.includes('accommodat') || q.includes('stay') || q.includes('travel') || q.includes('hotel') || q.includes('sleep') || q.includes('overnight')) {
                return '🏨 For offline participants, accommodation details will be shared after registration. The 48-hour format means you can hack through the night! For online participants, just need a good internet connection and your development setup. ☕';
            }

            // Beginner / first time / newbie / experience
            if (q.includes('beginner') || q.includes('first time') || q.includes('newbie') || q.includes('experience') || q.includes('never') || q.includes('no idea') || q.includes('scared') || q.includes('nervous')) {
                return '🌟 First hackathon? You\'re in the RIGHT place! Reactiveon welcomes beginners with:\n🎓 Pre-event workshops to get you ready\n🧑‍💼 Dedicated mentors for first-timers\n👥 Team formation to pair you with experienced members\n🏆 "Best Freshman Team" award!\nEveryone starts somewhere — just bring your curiosity! 💪';
            }

            // Idea / project / what to build
            if (q.includes('idea') || q.includes('project') || q.includes('what to build') || q.includes('inspiration') || q.includes('suggest') || q.includes('example')) {
                return '💡 Need project ideas? Pick a track and think about real problems:\n🤖 AI: Smart study assistant, accessibility tool\n🔗 Web3: Decentralized voting, NFT marketplace\n🏥 Health: Mental health tracker, telemedicine\n🌱 Green: Carbon footprint calculator, waste management\n🎮 Gaming: Educational VR, immersive simulation\n💡 Open: Anything innovative! The best ideas solve real problems. 🧠';
            }

            // API / hackathon related technical
            if (q.includes('api') || q.includes('database') || q.includes('deploy') || q.includes('host') || q.includes('cloud credits') || q.includes('server')) {
                return '☁️ You\'ll get free cloud credits from AWS/GCP/Azure! You can use any APIs, databases, and hosting services. Deploy your project wherever you like — we care about the demo and the code. Mentors will help with technical challenges! 🛠️';
            }

            // Fun / exciting / why join
            if (q.includes('why') || q.includes('fun') || q.includes('exciting') || q.includes('worth') || q.includes('should i') || q.includes('reason')) {
                return '🚀 Why Reactiveon? Here\'s why 2000+ students are joining:\n💰 ₹5L+ prizes — build & win!\n🧑‍💼 Network with 50+ industry mentors\n🎓 Learn cutting-edge tech in workshops\n👥 Meet like-minded innovators\n🎁 Free food, swag & certificates\n💼 Resume-boosting experience\n⚡ 48 hours of pure innovation!\nDon\'t miss it — register NOW! 🔥';
            }

            // Deadline / last date / registration deadline
            if (q.includes('deadline') || q.includes('last date') || q.includes('registration close') || q.includes('hurry') || q.includes('late')) {
                return '⏰ Registrations are open NOW but spots fill fast! Don\'t wait — register today at the form below. The hackathon kicks off April 20, 2026. Team formation is April 18. Secure your spot! 🔥';
            }

            // Default fallback
            return '⚡ Great question! Here\'s a quick overview: Reactiveon 2026 is a 48-hour hackathon (April 20-22) with ₹5L+ prizes, 6 tracks, 50+ mentors from top tech companies, and it\'s completely FREE!\n\nTry asking about: 📅 dates, 🏆 prizes, 🎯 tracks, 👥 teams, 📝 registration, 🧑‍💼 mentors, or 🎁 perks!';
        }

        sendBtn.addEventListener('click', sendMessage);
        input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });
    }
})();