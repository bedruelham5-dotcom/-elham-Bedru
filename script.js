/* 
    Premium Portfolio Interactivity
    Elahm Bedru - Professional Tech Portfolio
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Scroll Reveal Animation (Robust) ---
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => el.classList.add('active')); // Immediate reveal for speed
    
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, revealOptions);
    
    // Safety Fallback: Reveal all if Observer isn't supported or fails
    if (!('IntersectionObserver' in window)) {
        console.warn("IntersectionObserver not supported. Manual reveal.");
        revealElements.forEach(el => el.classList.add('active'));
    } else {
        revealElements.forEach(el => revealObserver.observe(el));
    }

    // Secondary Safety: Force reveal everything after 4 seconds
    setTimeout(() => {
        revealElements.forEach(el => {
            if (!el.classList.contains('active')) {
                el.classList.add('active');
            }
        });
    }, 4000);

    // --- Navigation Background Shift ---
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(5, 5, 5, 0.95)';
            nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        } else {
            nav.style.background = 'rgba(5, 5, 5, 0.8)';
            nav.style.boxShadow = 'none';
        }
    });

    // --- Theme Toggle Logic ---
    const themeToggle = document.getElementById('theme-toggle');
    const icon = themeToggle.querySelector('i');
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    // --- Mobile Menu Logic ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });
    }

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // --- Form Interaction (Simulated) ---
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending Securely...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerText = 'Message Sent Successfully!';
                btn.style.background = '#10b981'; // Success Green
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                    contactForm.reset();
                }, 3000);
            }, 1500);
        });
    }

    // --- Smooth Scroll for Mobile ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    // --- Custom Cursor Logic ---
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');
    
    if (cursor && cursorDot) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
        });

        document.addEventListener('mousedown', () => cursor.style.transform = 'scale(0.8)');
        document.addEventListener('mouseup', () => cursor.style.transform = 'scale(1)');
        
        const links = document.querySelectorAll('a, button, .glass-card, input, textarea');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.background = 'rgba(59, 130, 246, 0.1)';
            });
            link.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.background = 'transparent';
            });
        });
    }

    // --- 3D Tilt Effect for Project Cards ---
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });

    // --- Terminal Engine ---
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');

    if (terminalInput) {
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = terminalInput.value.toLowerCase().trim();
                processCommand(command);
                terminalInput.value = '';
            }
        });

        document.querySelector('.terminal-window').addEventListener('click', () => {
            terminalInput.focus();
        });
    }

    function processCommand(cmd) {
        let response = '';
        switch(cmd) {
            case 'help':
                response = 'Available: [help, projects, contact, about, skills, clear, matrix]';
                break;
            case 'projects':
                response = '1. AI Budget System (React)<br>2. House Rental (Django)<br>3. Hotel Mgt (PHP)';
                break;
            case 'contact':
                response = 'Email: bedruelham@gmail.com | Phone: +251962721311';
                break;
            case 'about':
                response = 'Elham Bedru: CS Graduate @ WSU | Front-End Focused';
                break;
            case 'skills':
                response = 'JS, React, Flutter, Dart, Python, HTML/CSS, Tailwind';
                break;
            case 'whoami':
                response = 'Elham Bedru: Front-End Developer | CS Graduate | Digital Architect';
                break;
            case 'clear':
                const outputLines = terminalOutput.querySelectorAll('div:not(.terminal-input-line)');
                outputLines.forEach(line => line.remove());
                return;
            case 'matrix':
                response = 'Simulation initiated... [Security Level: HIGH]';
                document.body.style.textShadow = '0 0 5px var(--accent)';
                setTimeout(() => document.body.style.textShadow = 'none', 2000);
                break;
            case '': return;
            default: response = `Unknown command: ${cmd}. Try 'help'`;
        }
        
        const line = document.createElement('div');
        line.innerHTML = `<span style="color: var(--neon-green)">$</span> ${cmd}<br><span style="color: var(--text-dim)">${response}</span>`;
        terminalOutput.insertBefore(line, terminalInput.parentElement);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    // --- Contact Form Logic ---
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.innerText;
            
            submitBtn.innerText = 'Connecting...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerText = 'Connected Successfully!';
                submitBtn.style.background = 'var(--neon-green)';
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.style.background = 'var(--accent)';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // --- Back to Top Logic ---
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Uptime Live Counter ---
    const startTime = Date.now();
    const uptimeElement = document.querySelector('.status-card strong');
    
    if (uptimeElement) {
        setInterval(() => {
            const seconds = Math.floor((Date.now() - startTime) / 1000);
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            uptimeElement.innerText = `99.9% / Live: ${minutes}m ${remainingSeconds}s`;
        }, 1000);
    }
});
