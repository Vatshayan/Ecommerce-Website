// GSAP Navbar Animations
// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Animate logo - slide in from left with bounce
    gsap.from('.logo', {
        duration: 1,
        x: -100,
        opacity: 0,
        ease: 'bounce.out',
        delay: 0.2
    });

    // Animate menu items - stagger animation (one by one)
    gsap.from('#menu-items li', {
        duration: 0.8,
        y: -50,
        opacity: 0,
        stagger: 0.15,  // 0.15s delay between each item
        ease: 'power2.out',
        delay: 0.5
    });

    // Animate cart icon - fade in with scale
    gsap.from('.cart-img', {
        duration: 0.8,
        scale: 0,
        opacity: 0,
        ease: 'back.out(1.7)',
        delay: 1.2
    });

    // Animate mobile menu icon
    gsap.from('.menu-icon', {
        duration: 0.6,
        rotation: 180,
        opacity: 0,
        ease: 'power2.out',
        delay: 1.3
    });

    // Animate hero heading
    gsap.from('.text-white', {
        duration: 1,
        x: -100,
        opacity: 0,
        ease: 'power3.out',
        delay: 1.5
    });

    // Animate hero paragraphs
    gsap.from('.row .col-md-6 p', {
        duration: 0.8,
        x: -50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        delay: 1.8
    });

    // Animate explore button
    gsap.from('.btn-main', {
        duration: 0.8,
        scale: 0.5,
        opacity: 0,
        ease: 'elastic.out(1, 0.5)',
        delay: 2.2
    });

    // Animate hero image
    gsap.from('.center', {
        duration: 1.2,
        x: 100,
        opacity: 0,
        rotation: 5,
        ease: 'power3.out',
        delay: 1.6
    });

    // Add hover animations for menu items
    const menuLinks = document.querySelectorAll('#menu-items a');
    menuLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                y: -3,
                color: '#210583',
                ease: 'power2.out'
            });
        });
        
        link.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                y: 0,
                color: '#f5f4f4',
                ease: 'power2.out'
            });
        });
    });

    // Add cart icon pulse animation on hover
    const cartIcon = document.querySelector('.cart-img');
    if (cartIcon) {
        cartIcon.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1.2,
                rotation: 10,
                ease: 'back.out(2)'
            });
        });
        
        cartIcon.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1,
                rotation: 0,
                ease: 'power2.out'
            });
        });
    }

    // Scroll-triggered animations for product sections
    gsap.from('.title', {
        scrollTrigger: {
            trigger: '.title',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate product cards on scroll
    gsap.from('.box-container', {
        scrollTrigger: {
            trigger: '.box-container',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.6,
        y: 50,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });
});

// Navbar scroll effect - add background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        gsap.to(navbar, {
            duration: 0.3,
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            padding: '15px 20px',
            ease: 'power2.out'
        });
    } else {
        gsap.to(navbar, {
            duration: 0.3,
            backgroundColor: 'transparent',
            padding: '20px',
            ease: 'power2.out'
        });
    }
});
