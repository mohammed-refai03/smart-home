document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    // Select all elements to animate
    const animateElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    animateElements.forEach(el => observer.observe(el));

    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navbarMenu = document.querySelector('.navbar');
    if (mobileBtn && navbarMenu) {
        mobileBtn.addEventListener('click', () => {
            navbarMenu.classList.toggle('menu-open');
            const icon = mobileBtn.querySelector('i');
            if (navbarMenu.classList.contains('menu-open')) {
                document.body.classList.add('menu-open'); mobileBtn.classList.add('active'); document.body.style.overflow = 'hidden';
                if(icon) { icon.classList.remove('ph-list'); icon.classList.add('ph-x'); }
            } else {
                document.body.classList.remove('menu-open'); mobileBtn.classList.remove('active'); document.body.style.overflow = '';
                if(icon) { icon.classList.remove('ph-x'); icon.classList.add('ph-list'); }
            }
        });
    }

    // Page Hero GSAP Animation (for About, Services, Blog)
    if (document.querySelector('.page-hero .hero-title')) {
        gsap.to('.page-hero .hero-title', {
            opacity: 1,
            letterSpacing: 'normal',
            duration: 1.5,
            ease: 'power4.out',
            delay: 0.2
        });
    }

    // Testimonial Slider
    const testImg = document.getElementById('test-img');
    const testQuote = document.getElementById('test-quote');
    const testName = document.getElementById('test-name');
    const testRole = document.getElementById('test-role');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (testImg && testQuote) {
        const testimonials = [
            {
                img: 'assets/images/testimonial_portrait_1782149618846.webp',
                quote: '"The best investment for our new home. The automation is flawless and intuitive. I can\'t imagine living any other way."',
                name: 'Sarah Jenkins',
                role: 'Homeowner, California'
            },
            {
                img: 'assets/images/smart_living_1782149473135.webp',
                quote: '"Exceptional service from start to finish. The team handled everything professionally and the smart lighting is a game changer."',
                name: 'Michael Chen',
                role: 'Architect, Seattle'
            },
            {
                img: 'assets/images/expert_2_1782207538178.webp',
                quote: '"Our security system gives us total peace of mind. The integration with our phones is seamless and incredibly responsive."',
                name: 'Emma Thompson',
                role: 'Business Owner, NY'
            }
        ];

        let currentTestimonial = 0;
        let autoSlideInterval;

        const updateTestimonial = (index) => {
            gsap.to([testImg, testQuote, testName, testRole], {
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                    testImg.src = testimonials[index].img;
                    testQuote.innerHTML = testimonials[index].quote;
                    testName.innerHTML = testimonials[index].name;
                    testRole.innerHTML = testimonials[index].role;
                    gsap.to([testImg, testQuote, testName, testRole], {
                        opacity: 1,
                        duration: 0.3
                    });
                }
            });
        };

        const nextTestimonial = () => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            updateTestimonial(currentTestimonial);
            resetAutoSlide();
        };

        const prevTestimonial = () => {
            currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
            updateTestimonial(currentTestimonial);
            resetAutoSlide();
        };

        const resetAutoSlide = () => {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextTestimonial, 5000);
        };

        if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
        if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);

        // Start auto slide
        autoSlideInterval = setInterval(nextTestimonial, 5000);
    }


    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(i => {
                i.classList.remove('active');
                const answer = i.querySelector('.faq-answer');
                if (answer) answer.style.maxHeight = null;
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                if (answer) answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });
});

