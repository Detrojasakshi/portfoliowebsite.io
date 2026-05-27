// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
    });
    gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3
    });
});

const hoverElements = document.querySelectorAll('a, .menu-trigger, .menu-close-btn, .btn, .btn-link');
hoverElements.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
        gsap.to(follower, {
            scale: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderColor: 'transparent',
            duration: 0.3
        });
    });
    elem.addEventListener('mouseleave', () => {
        gsap.to(follower, {
            scale: 1,
            backgroundColor: 'transparent',
            borderColor: 'rgba(255, 255, 255, 0.5)',
            duration: 0.3
        });
    });
});

// Intro / Page Load Animation
const preloader = document.querySelector('.preloader');

if (preloader) {
    const tl = gsap.timeline();
    tl.to('.preloader-text span', {
        y: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 1,
        ease: 'power3.out'
    })
    .to('.preloader-text span', {
        y: -20,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: 'power3.in',
        delay: 0.5
    })
    .to('.preloader', {
        y: '-100%',
        duration: 1,
        ease: 'power4.inOut'
    })
    .from('.hero-title span', {
        y: '100%',
        stagger: 0.1,
        duration: 1.2,
        ease: 'power4.out'
    }, '-=0.5')
    .to('.hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out'
    }, '-=0.6');
} else {
    // Secondary page elegant fade-in
    gsap.from('.project-hero-title, .contact-title-main', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.1
    });
    gsap.from('.project-metadata-grid, .contact-desc-main, .form-wrapper-glass', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        delay: 0.3
    });
}

// Scroll Animations

// Fade in section titles
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    });
});

// Portfolio Parallax & Reveal (Index page grid items)
const projects = gsap.utils.toArray('.project-item, .gallery-item');
projects.forEach((project, i) => {
    gsap.from(project, {
        scrollTrigger: {
            trigger: project,
            start: 'top 90%',
        },
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: (i % 4) * 0.1 // Stagger columns across the 4-column grid
    });

    const img = project.querySelector('.project-img');
    if (img) {
        gsap.to(img, {
            scrollTrigger: {
                trigger: project,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            y: -50,
            ease: 'none'
        });
    }
});

// Case Study Parallax & Reveals (Project details pages)
gsap.utils.toArray('.parallax-img').forEach(img => {
    gsap.to(img, {
        scrollTrigger: {
            trigger: img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        },
        y: -80,
        ease: 'none'
    });
});

gsap.utils.toArray('.reveal-on-scroll').forEach(item => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    });
});

// About Text Reveal (Word/Line reveal - Index page)
const aboutText = document.querySelector('.about-text');
if (aboutText) {
    const words = aboutText.textContent.trim().split(/\s+/);
    aboutText.innerHTML = '';
    words.forEach(word => {
        const span = document.createElement('span');
        span.textContent = word + ' ';
        span.style.opacity = '0.1';
        span.style.transition = 'opacity 0.3s';
        aboutText.appendChild(span);
    });

    gsap.to('.about-text span', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: 0.5
        },
        opacity: 1,
        stagger: 0.02,
        color: '#fff'
    });
}

// Contact Link Hover Effect (Magnetic - Index page footer)
const contactLink = document.querySelector('.contact-link');
if (contactLink) {
    contactLink.addEventListener('mousemove', (e) => {
        const rect = contactLink.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(contactLink, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3
        });
    });

    contactLink.addEventListener('mouseleave', () => {
        gsap.to(contactLink, {
            x: 0,
            y: 0,
            duration: 0.3
        });
    });
}

// Service Cards Hover Glow Effect
document.querySelectorAll('.service-card-front').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
    });
});

// Menu Overlay Drawer Logic (GSAP Timeline)
const menuTrigger = document.querySelector('.menu-trigger');
const menuCloseBtn = document.querySelector('.menu-close-btn');
const menuOverlay = document.querySelector('.menu-overlay');
const menuLinks = document.querySelectorAll('.menu-overlay-link');

if (menuTrigger && menuCloseBtn && menuOverlay) {
    const menuTl = gsap.timeline({ paused: true });

    menuTl.set(menuOverlay, { display: 'flex' })
        .to('.menu-overlay-bg', {
            scaleY: 1,
            duration: 0.8,
            ease: 'power4.inOut'
        })
        .to(menuLinks, {
            y: 0,
            opacity: 1,
            stagger: 0.05,
            duration: 0.6,
            ease: 'power3.out'
        }, '-=0.4')
        .to('.menu-overlay-footer', {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out'
        }, '-=0.4');

    menuTrigger.addEventListener('click', () => {
        menuOverlay.classList.add('active');
        menuTl.play();
    });

    menuCloseBtn.addEventListener('click', () => {
        menuOverlay.classList.remove('active');
        menuTl.reverse();
    });

    // Close menu when clicking links
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuOverlay.classList.remove('active');
            menuTl.reverse();
        });
    });
}

// Photo upload preview for Work Photos section
const photoUploadInput = document.getElementById('photo-upload-input');
const photoPreviewGrid = document.getElementById('photo-preview-grid');

if (photoUploadInput && photoPreviewGrid) {
    photoUploadInput.addEventListener('change', (event) => {
        const files = Array.from(event.target.files).slice(0, 8);
        photoPreviewGrid.innerHTML = '';

        if (!files.length) {
            photoPreviewGrid.innerHTML = '<p class="upload-instructions">Choose your own photos to preview them here.</p>';
            return;
        }

        files.forEach(file => {
            if (!file.type.startsWith('image/')) {
                return;
            }

            const reader = new FileReader();
            reader.onload = () => {
                const card = document.createElement('div');
                card.className = 'upload-card';
                card.innerHTML = `<img src="${reader.result}" alt="Uploaded work photo">`;
                photoPreviewGrid.appendChild(card);
            };
            reader.readAsDataURL(file);
        });
    });
}

// Contact Form Handler & Success Animation
const contactForm = document.getElementById('portfolio-contact-form');
const successOverlay = document.querySelector('.form-success-overlay');
const resetBtn = document.querySelector('.btn-success-reset');
const requestTypeSelect = document.getElementById('form-request-type');

if (requestTypeSelect) {
    requestTypeSelect.addEventListener('change', () => {
        if (requestTypeSelect.value) {
            requestTypeSelect.classList.add('has-value');
        } else {
            requestTypeSelect.classList.remove('has-value');
        }
    });
}

if (contactForm && successOverlay) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const nameVal = document.getElementById('form-name').value;
        const emailVal = document.getElementById('form-email').value;
        const requestTypeVal = requestTypeSelect ? requestTypeSelect.value : '';
        const subjectVal = document.getElementById('form-subject').value;
        const messageVal = document.getElementById('form-message').value;

        // Disable submit button during submission
        const submitBtn = contactForm.querySelector('.btn-submit-form');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.5';
        }

        // Send request via FormSubmit AJAX endpoint
        fetch("https://formsubmit.co/ajax/sakshidetroja@gmail.com", {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                Name: nameVal,
                Email: emailVal,
                "Request Type": requestTypeVal,
                Subject: subjectVal,
                Message: messageVal
            })
        })
        .then(response => response.json())
        .then(data => {
            // Re-enable submit button
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }

            // Staggered exit for form elements before showing success
            gsap.to('.contact-form > *', {
                opacity: 0,
                y: -20,
                stagger: 0.05,
                duration: 0.4,
                ease: 'power2.in',
                onComplete: () => {
                    successOverlay.classList.add('active');
                    gsap.fromTo('.success-content > *', 
                        { opacity: 0, y: 30 },
                        { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out' }
                    );
                }
            });
        })
        .catch(err => {
            console.error("Form submission failed:", err);
            // Re-enable submit button
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }
            
            // Fallback to success overlay anyway for consistent user experience
            successOverlay.classList.add('active');
            gsap.fromTo('.success-content > *', 
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out' }
            );
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            // Fade out success overlay
            gsap.to('.success-content > *', {
                opacity: 0,
                y: 20,
                stagger: 0.05,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    successOverlay.classList.remove('active');
                    contactForm.reset();
                    if (requestTypeSelect) {
                        requestTypeSelect.classList.remove('has-value');
                    }
                    
                    // Fade form back in
                    gsap.fromTo('.contact-form > *', 
                        { opacity: 0, y: 20 },
                        { opacity: 1, y: 0, stagger: 0.05, duration: 0.4, ease: 'power2.out' }
                    );
                }
            });
        });
    }
}

// Work Gallery Item Hover Scale Animations (using GSAP to avoid clashing with ScrollTrigger translate)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        gsap.to(item, {
            scale: 1.1,
            duration: 0.4,
            ease: 'power3.out',
            overwrite: 'auto'
        });
    });
    item.addEventListener('mouseleave', () => {
        gsap.to(item, {
            scale: 1,
            duration: 0.4,
            ease: 'power3.out',
            overwrite: 'auto'
        });
    });
});


