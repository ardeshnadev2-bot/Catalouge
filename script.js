document.addEventListener('DOMContentLoaded', () => {
    
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // ==========================================
    // Section-Based Navigation (SPA Logic)
    // ==========================================
    const pageViews = document.querySelectorAll('.page-view');
    const navLinks = document.querySelectorAll('.nav-links a');
    const allLinkBtns = document.querySelectorAll('.nav-links a, .nav-link-btn');

    // Function to switch active view
    function switchView(targetId) {
        // Hide all views
        pageViews.forEach(view => {
            view.classList.remove('active-view');
        });

        // Show target view
        const targetView = document.getElementById(targetId);
        if(targetView) {
            targetView.classList.add('active-view');
        }

        // Update active class on main nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${targetId}`) {
                link.classList.add('active');
            }
        });

        // Scroll to top of page smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Attach click listeners to all navigational buttons/links
    allLinkBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const href = btn.getAttribute('href');
            if (href && href.startsWith('#view-')) {
                e.preventDefault();
                const targetId = href.substring(1); // remove '#'
                switchView(targetId);
            }
        });
    });

    // Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if(navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            if(icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Simple Gallery Carousel
    const track = document.querySelector('.gallery-track');
    if(track) {
        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.btn-right');
        const prevButton = document.querySelector('.btn-left');
        let slideWidth = slides[0].getBoundingClientRect().width;

        // Arrange slides next to one another
        const setSlidePosition = (slide, index) => {
            slide.style.left = slideWidth * index + 'px';
        };
        slides.forEach(setSlidePosition);

        // Update slide width on resize
        window.addEventListener('resize', () => {
            slideWidth = slides[0].getBoundingClientRect().width;
            slides.forEach(setSlidePosition);
            
            // Re-align current slide
            const currentSlide = track.querySelector('.current-slide');
            track.style.transform = 'translateX(-' + currentSlide.style.left + ')';
        });

        const moveToSlide = (track, currentSlide, targetSlide) => {
            track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
            currentSlide.classList.remove('current-slide');
            targetSlide.classList.add('current-slide');
        };

        nextButton.addEventListener('click', e => {
            const currentSlide = track.querySelector('.current-slide');
            const nextSlide = currentSlide.nextElementSibling || slides[0]; // loop back to start
            moveToSlide(track, currentSlide, nextSlide);
        });

        prevButton.addEventListener('click', e => {
            const currentSlide = track.querySelector('.current-slide');
            const prevSlide = currentSlide.previousElementSibling || slides[slides.length - 1]; // loop back to end
            moveToSlide(track, currentSlide, prevSlide);
        });
        
        // Auto play carousel
        setInterval(() => {
            const currentSlide = track.querySelector('.current-slide');
            const nextSlide = currentSlide.nextElementSibling || slides[0];
            moveToSlide(track, currentSlide, nextSlide);
        }, 5000);
    }

    // ==========================================
    // 3D Global Map Initialization
    // ==========================================
    if (typeof VANTA !== 'undefined') {
        if(document.getElementById('about-globe')) {
            VANTA.GLOBE({
                el: "#about-globe",
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.00,
                minWidth: 200.00,
                scale: 1.00,
                scaleMobile: 1.00,
                color: 0x40a4d6,
                size: 1.20,
                backgroundColor: 0xffffff
            });
        }
        
        if(document.getElementById('footer-globe')) {
            VANTA.GLOBE({
                el: "#footer-globe",
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 150.00,
                minWidth: 150.00,
                scale: 1.00,
                scaleMobile: 1.00,
                color: 0x40a4d6,
                size: 0.90,
                backgroundColor: 0x1e2d3b
            });
        }
    }

    // Form submission handler
    const inquiryForm = document.getElementById('inquiryForm');
    if(inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your inquiry! We will get back to you soon.');
            inquiryForm.reset();
        });
    }
});
