/**
 * SCRIPT.JS - Interactive logic for Campborn Huembi's Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initTypewriter();
    initScrollReveal();
    initNavbar();
    init3DTilt();
    initRipple();
    initParallax();
    initContactForm();
    initStatsCount();
});

/* 1. Particle Canvas Engine */
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 60;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.color = 'rgba(167, 139, 250, 0.3)';
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        resize();
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.update();
            p.draw();
            for (let j = i + 1; j < particles.length; j++) {
                const dx = p.x - particles[j].x;
                const dy = p.y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    ctx.strokeStyle = `rgba(244, 114, 182, ${0.15 * (1 - dist / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    init();
    animate();
}

/* 2. Typewriter Effect */
function initTypewriter() {
    const text = document.getElementById('typewriter');
    const phrases = [
        "AI-Powered DevOps Engineer",
        "MLOps & Cloud Architect",
        "CI/CD Pipeline Developer",
        "UI/UX Design Enthusiast"
    ];
    let i = 0, j = 0, isDeleting = false;

    function type() {
        const currentPhrase = phrases[i];
        if (isDeleting) {
            text.textContent = currentPhrase.substring(0, j - 1);
            j--;
        } else {
            text.textContent = currentPhrase.substring(0, j + 1);
            j++;
        }

        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && j === currentPhrase.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && j === 0) {
            isDeleting = false;
            i = (i + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();
}

/* 3. Scroll Reveal */
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                if (entry.target.id === 'skills') {
                    entry.target.querySelectorAll('.progress-fill').forEach(bar => {
                        bar.style.width = bar.getAttribute('data-percent') + '%';
                    });
                }
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('section').forEach(s => observer.observe(s));
}

/* 4. Navbar */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

/* 5. 3D Tilt Effect */
function init3DTilt() {
    document.querySelectorAll('.interactive-card, #tilt-box').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = (y - rect.height / 2) / 12;
            const rotateY = (rect.width / 2 - x) / 12;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });
}

/* 6. Ripple Effect */
function initRipple() {
    document.querySelectorAll('.nav-cta, .interactive-card, .glass button').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const circle = document.createElement('span');
            const d = Math.max(this.clientWidth, this.clientHeight);
            const rect = this.getBoundingClientRect();
            circle.style.width = circle.style.height = d + 'px';
            circle.style.left = e.clientX - rect.left - d/2 + 'px';
            circle.style.top = e.clientY - rect.top - d/2 + 'px';
            circle.classList.add('ripple');
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(circle);
            setTimeout(() => circle.remove(), 600);
        });
    });
}

/* 7. Mouse Parallax */
function initParallax() {
    const visual = document.querySelector('.hero-visual');
    const orb = document.querySelector('.orb-container');
    window.addEventListener('mousemove', e => {
        const x = (window.innerWidth / 2 - e.pageX) / 40;
        const y = (window.innerHeight / 2 - e.pageY) / 40;
        if (visual) visual.style.transform = `translateX(${x}px) translateY(${y}px)`;
        if (orb) orb.style.transform = `translateX(${-x * 2}px) translateY(${-y * 2}px)`;
    });
}

/* 8. Contact Form */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            status.textContent = "Sending message...";
            status.style.display = "block";
            status.style.color = "var(--acc-primary)";
            setTimeout(() => {
                status.textContent = "Message sent! I'll get back to you soon. 🚀";
                status.style.color = "var(--acc-accent)";
                form.reset();
            }, 1500);
        });
    }
}

/* 9. Stats Counter */
function initStatsCount() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                const updateCount = () => {
                    const count = +entry.target.innerText.replace(/[+%]/, '');
                    const speed = Math.max(target / 40, 1);
                    if (count < target) {
                        entry.target.innerText = Math.ceil(count + speed) + (entry.target.innerText.includes('%') ? '%' : '+');
                        setTimeout(updateCount, 30);
                    } else {
                        entry.target.innerText = target + (entry.target.innerText.includes('%') ? '%' : '+');
                    }
                };
                updateCount();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 1 });

    document.querySelectorAll('.stat-item h3').forEach(stat => observer.observe(stat));
}
