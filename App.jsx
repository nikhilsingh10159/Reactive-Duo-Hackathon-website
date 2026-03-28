import React, { useState, useEffect, useRef, useCallback } from 'react';
function useInView(options = {}) {
    const ref = useRef(null);
    const [isInView, setIsInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
                if (options.once !== false) observer.unobserve(el);
            }
        }, { threshold: options.threshold || 0.1, rootMargin: options.rootMargin || '0px' });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return [ref, isInView];
}
function useCounter(target, duration = 2000, startOnView = true) {
    const [count, setCount] = useState(0);
    const [ref, isInView] = useInView({ once: true });
    const hasAnimated = useRef(false);
    useEffect(() => {
        if (!startOnView || !isInView || hasAnimated.current) return;
        hasAnimated.current = true;
        const start = performance.now();
        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(update);
            else setCount(target);
        }
        requestAnimationFrame(update);
    }, [isInView, target, duration, startOnView]);
    return [ref, count];
}
function useCountdown(deadline) {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
    useEffect(() => {
        function update() {
            const diff = new Date(deadline).getTime() - Date.now();
            if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
            setTimeLeft({
                days: Math.floor(diff / 86400000),
                hours: Math.floor((diff % 86400000) / 3600000),
                mins: Math.floor((diff % 3600000) / 60000),
                secs: Math.floor((diff % 60000) / 1000),
            });
        }
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, [deadline]);
    return timeLeft;
}
function useTypewriter(text, speed = 35, startOnView = true) {
    const [displayed, setDisplayed] = useState('');
    const [showCursor, setShowCursor] = useState(true);
    const [ref, isInView] = useInView({ once: true });
    useEffect(() => {
        if (!startOnView || !isInView || displayed.length >= text.length) return;
        const timeout = setTimeout(() => {
            setDisplayed(text.slice(0, displayed.length + 1));
        }, speed);
        return () => clearTimeout(timeout);
    }, [isInView, displayed, text, speed, startOnView]);
    useEffect(() => {
        if (displayed.length >= text.length) {
            const timeout = setTimeout(() => setShowCursor(false), 2000);
            return () => clearTimeout(timeout);
        }
    }, [displayed, text]);
    return [ref, displayed, showCursor];
}
const FEATURES = [
    { icon: '⚡', title: 'Lightning Fast', desc: 'Focus on speed and efficiency using modern reactive frameworks, APIs, and cutting-edge dev tools.' },
    { icon: '👥', title: 'Mentor Led', desc: 'Get direct mentorship and feedback from industry experts from Google, Microsoft, and top startups.' },
    { icon: '🌍', title: 'Global Stage', desc: 'Compete with teams worldwide, get featured on our platform, and showcase your project to investors.' },
    { icon: '🏆', title: 'Epic Prizes', desc: 'Win from a massive prize pool of ₹5,00,000+ including cash, gadgets, internships, and cloud credits.' },
    { icon: '💻', title: 'Workshops', desc: 'Hands-on workshops on AI/ML, Web3, Cloud, and System Design by industry professionals.' },
    { icon: '✨', title: 'Networking', desc: 'Connect with 2000+ developers, founders, and tech leaders in dedicated networking sessions.' },
];
const TRACKS = [
    { num: '01', icon: '🧠', title: 'AI & Machine Learning', desc: 'Build intelligent agents, generative AI tools, or automation pipelines using LLMs, computer vision, and NLP.', tags: ['Python', 'TensorFlow', 'OpenAI'] },
    { num: '02', icon: '🛡️', title: 'Web3 & Blockchain', desc: 'Create decentralized applications, smart contracts, or DeFi protocols that redefine digital ownership.', tags: ['Solidity', 'Ethereum', 'IPFS'] },
    { num: '03', icon: '❤️', title: 'Health & Wellness', desc: 'Design solutions that improve mental health, fitness tracking, telemedicine, or accessibility tools.', tags: ['React', 'IoT', 'APIs'] },
    { num: '04', icon: '🌿', title: 'Sustainability & CleanTech', desc: 'Tackle climate change, build carbon trackers, energy monitoring systems, or sustainable supply chain tools.', tags: ['Node.js', 'Data Viz', 'Cloud'] },
    { num: '05', icon: '🎮', title: 'Gaming & XR', desc: 'Develop immersive games, AR/VR experiences, or interactive simulations that push creative boundaries.', tags: ['Unity', 'Three.js', 'WebXR'] },
    { num: '06', icon: '💡', title: 'Open Innovation', desc: "Got an idea that doesn't fit any track? This is your playground — bring any creative project to life.", tags: ['Any Stack', 'Creative', 'Wild Card'] },
];
const FAQ_DATA = [
    { q: 'Who can participate in Reactiveon?', a: 'Any college student currently enrolled in an undergraduate or postgraduate program can participate. No prior hackathon experience is required!' },
    { q: 'Do I need a team to register?', a: 'You can register solo and join our team formation session before the hackathon, or register with a team of 2–4 members.' },
    { q: 'Is there a registration fee?', a: 'No! Reactiveon is completely free to participate. We also provide free food, swag, and cloud credits to all participants.' },
    { q: 'What should I bring?', a: 'Bring your laptop, charger, and your best ideas! For offline participants, we recommend bringing a sleeping bag for the overnight session.' },
    { q: 'Can I use pre-written code or templates?', a: 'You can use open-source libraries and frameworks, but the core project must be built during the hackathon. Pre-existing projects are not allowed.' },
    { q: 'Will I receive a certificate?', a: 'Yes! All participants who submit a project will receive a participation certificate. Winners get special achievement certificates.' },
];
function AnimatedSection({ children, className = '', delay = 0 }) {
    const [ref, isInView] = useInView({ threshold: 0.1 });
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
            }}
        >
            {children}
        </div>
    );
}
function StatItem({ count, suffix, label }) {
    const [ref, value] = useCounter(count);
    return (
        <div className="stat-item" ref={ref}>
            <span className="stat-number">{value}</span>
            <span className="stat-plus">{suffix}</span>
            <span className="stat-label">{label}</span>
        </div>
    );
}
function FAQItem({ question, answer }) {
    const [isOpen, setIsOpen] = useState(false);
    const answerRef = useRef(null);
    return (
        <div className={`faq-item ${isOpen ? 'active' : ''}`}>
            <button
                className="faq-question"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                <span>{question}</span>
                <span style={{
                    display: 'inline-block',
                    transition: 'transform 0.3s',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
                    color: 'var(--accent)',
                    fontSize: '1.2rem',
                }}>+</span>
            </button>
            <div
                ref={answerRef}
                className="faq-answer"
                style={{
                    maxHeight: isOpen ? answerRef.current?.scrollHeight + 24 + 'px' : '0',
                    paddingBottom: isOpen ? '1.5rem' : '0',
                }}
            >
                <p>{answer}</p>
            </div>
        </div>
    );
}
const App = () => {
    const [sloganRef, sloganText, showCursor] = useTypewriter('Reactiveon — Where Innovation Meets Reaction');
    const countdown = useCountdown('2026-04-15T23:59:59');
    const [formState, setFormState] = useState('idle'); // idle | loading | success
    const handleSubmit = useCallback((e) => {
        e.preventDefault();
        setFormState('loading');
        setTimeout(() => setFormState('success'), 2000);
    }, []);
    return (
        <>
            {}
            <section className="hero" id="hero">
                <div className="hero-glow" />
                <div className="hero-grid-overlay" />
                <div className="hero-content">
                    <AnimatedSection>
                        <div className="hero-badge">
                            <span className="badge-dot" />
                            <span>Registration Open — Limited Spots</span>
                        </div>
                    </AnimatedSection>
                    <AnimatedSection delay={0.15}>
                        <h1 className="hero-title">
                            <span className="title-line">Where</span>
                            <span className="title-line title-gradient">Innovation</span>
                            <span className="title-line">Meets <span className="title-highlight">Reaction.</span></span>
                        </h1>
                    </AnimatedSection>
                    <AnimatedSection delay={0.3}>
                        <p className="hero-slogan" ref={sloganRef}>
                            {sloganText}
                            {showCursor && <span className="typewriter-cursor" />}
                        </p>
                    </AnimatedSection>
                    <AnimatedSection delay={0.45}>
                        <p className="hero-desc">
                            Join 2000+ students in the ultimate 48-hour coding marathon. Build groundbreaking projects, learn from industry mentors, and compete for ₹5,00,000+ in prizes.
                        </p>
                    </AnimatedSection>
                    <AnimatedSection delay={0.6}>
                        <div className="hero-stats">
                            <StatItem count={2000} suffix="+" label="Participants" />
                            <div className="stat-divider" />
                            <StatItem count={48} suffix="hrs" label="of Hacking" />
                            <div className="stat-divider" />
                            <StatItem count={50} suffix="+" label="Mentors" />
                            <div className="stat-divider" />
                            <StatItem count={5} suffix="L+" label="In Prizes" />
                        </div>
                    </AnimatedSection>
                </div>
            </section>
            {}
            <section className="section" id="about">
                <div className="section-container">
                    <AnimatedSection className="section-header">
                        <span className="section-label">About the Event</span>
                        <h2 className="section-title">More Than a Hackathon.<br /><span className="text-gradient">A Movement.</span></h2>
                        <p className="section-desc">Reactiveon empowers student creators to ship innovative products, collaborate with global talent, and launch their ideas into reality — all in 48 hours.</p>
                    </AnimatedSection>
                    <div className="features-grid">
                        {FEATURES.map((f, i) => (
                            <AnimatedSection key={i} className="feature-card" delay={i * 0.1}>
                                <div className="feature-icon-wrap"><span style={{ fontSize: '1.5rem' }}>{f.icon}</span></div>
                                <h3 className="feature-title">{f.title}</h3>
                                <p className="feature-desc">{f.desc}</p>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>
            {}
            <section className="section" id="tracks">
                <div className="section-container">
                    <AnimatedSection className="section-header">
                        <span className="section-label">Hackathon Tracks</span>
                        <h2 className="section-title">Choose Your <span className="text-gradient">Arena</span></h2>
                        <p className="section-desc">Pick the domain that excites you most. Each track is judged independently with dedicated prizes and mentors.</p>
                    </AnimatedSection>
                    <div className="tracks-grid">
                        {TRACKS.map((t, i) => (
                            <AnimatedSection key={i} className="track-card" delay={i * 0.1}>
                                <div className="track-number">{t.num}</div>
                                <div className="track-icon-wrap"><span style={{ fontSize: '1.5rem' }}>{t.icon}</span></div>
                                <h3 className="track-title">{t.title}</h3>
                                <p className="track-desc">{t.desc}</p>
                                <div className="track-tags">
                                    {t.tags.map((tag, j) => <span key={j} className="tag">{tag}</span>)}
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>
            {}
            <section className="section section-dark" id="faq">
                <div className="section-container">
                    <AnimatedSection className="section-header">
                        <span className="section-label">Got Questions?</span>
                        <h2 className="section-title">Frequently <span className="text-gradient">Asked</span></h2>
                    </AnimatedSection>
                    <div className="faq-container">
                        {FAQ_DATA.map((item, i) => (
                            <FAQItem key={i} question={item.q} answer={item.a} />
                        ))}
                    </div>
                </div>
            </section>
            {}
            <section className="section" id="register">
                <div className="section-container">
                    <AnimatedSection className="section-header">
                        <span className="section-label">Join Us</span>
                        <h2 className="section-title">Register for <span className="text-gradient">Reactiveon</span></h2>
                        <p className="section-desc">Secure your spot now. Limited seats available!</p>
                    </AnimatedSection>
                    <AnimatedSection>
                        <div className="countdown-timer" style={{ justifyContent: 'center', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            {['days', 'hours', 'mins', 'secs'].map((unit, i) => (
                                <React.Fragment key={unit}>
                                    {i > 0 && <div className="countdown-sep">:</div>}
                                    <div className="countdown-block">
                                        <span className="countdown-num">{String(countdown[unit]).padStart(2, '0')}</span>
                                        <span className="countdown-label">{unit.charAt(0).toUpperCase() + unit.slice(1)}</span>
                                    </div>
                                </React.Fragment>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </section>
            {}
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-bottom">
                        <p>&copy; 2026 Reactiveon. Built with ❤️ by Reactive Duo for the Hackathon Community.</p>
                        <p className="footer-made">Made with React, GSAP & Canvas Confetti</p>
                    </div>
                </div>
            </footer>
        </>
    );
};
export default App;