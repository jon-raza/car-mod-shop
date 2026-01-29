/* js/script.js */
// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
            
            // Animate menu lines
            const menuLines = document.querySelectorAll('.menu-line');
            if (navMenu.classList.contains('active')) {
                menuLines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                menuLines[1].style.opacity = '0';
                menuLines[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                menuLines[0].style.transform = 'none';
                menuLines[1].style.opacity = '1';
                menuLines[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.nav-container') && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            
            const menuLines = document.querySelectorAll('.menu-line');
            menuLines[0].style.transform = 'none';
            menuLines[1].style.opacity = '1';
            menuLines[2].style.transform = 'none';
        }
    });
    
    // Gallery Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Filter gallery items
                galleryItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    
                    if (filterValue === 'all' || itemCategory === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // Project Modal
    const galleryViewBtns = document.querySelectorAll('.gallery-view-btn');
    const modal = document.getElementById('projectModal');
    const modalClose = document.querySelector('.modal-close');
    const modalThumbnails = document.querySelectorAll('.modal-thumbnail');
    
    // Project data for modal
    const projectData = {
        1: {
            title: "BMW M4 Performance Build",
            category: "Performance",
            date: "March 2023",
            description: "This BMW M4 underwent a comprehensive performance transformation including ECU remapping, custom exhaust system, suspension upgrades, and carbon fiber aerodynamic enhancements. The result is a vehicle with 30% more power and improved handling characteristics.",
            mods: [
                "ECU Remapping & Dyno Tuning",
                "Custom Cat-Back Exhaust System",
                "Adjustable Coilover Suspension",
                "Carbon Fiber Front Splitter",
                "Carbon Fiber Rear Diffuser",
                "Performance Brake Upgrade",
                "Custom Wheel & Tire Package"
            ],
            stats: {
                power: "+30%",
                torque: "+25%",
                time: "14"
            }
        },
        2: {
            title: "Audi R8 Custom Wrap",
            category: "Wraps & Paint",
            date: "February 2023",
            description: "Full vehicle wrap with premium 3M vinyl in matte navy blue with gloss black accents. Custom design includes geometric patterns on hood and roof for a unique, aggressive appearance.",
            mods: [
                "Full Vehicle Matte Navy Blue Wrap",
                "Gloss Black Accent Patterns",
                "Custom Geometric Hood Design",
                "Roof Wrap with Carbon Fiber Texture",
                "Professional Paint Protection Film",
                "Ceramic Coating Application",
                "Custom Badging & Emblems"
            ],
            stats: {
                power: "0%",
                torque: "0%",
                time: "5"
            }
        },
        3: {
            title: "Nissan GTR Track Setup",
            category: "Suspension",
            date: "January 2023",
            description: "Complete track-focused build with emphasis on handling and aerodynamics. The vehicle features advanced suspension tuning, weight reduction, and aerodynamic enhancements for optimal lap times.",
            mods: [
                "Track-Tuned Coilover Suspension",
                "Aerodynamic Body Kit",
                "Carbon Fiber Rear Wing",
                "Performance Brake Cooling System",
                "Weight Reduction Modifications",
                "Track-Aligned Geometry Setup",
                "Performance Tire Package"
            ],
            stats: {
                power: "+15%",
                torque: "+12%",
                time: "21"
            }
        },
        4: {
            title: "Mercedes AMG Audio System",
            category: "Audio & Interior",
            date: "December 2022",
            description: "Premium audio system installation with custom fabrication. Features a competition-grade sound system with advanced signal processing and custom interior accents to match the vehicle's luxury aesthetic.",
            mods: [
                "Competition-Grade Audio Components",
                "Custom Subwoofer Enclosure",
                "Advanced DSP & Signal Processing",
                "Complete Sound Deadening",
                "Custom Interior Trim",
                "Ambient Lighting Upgrade",
                "Premium Leather Upholstery"
            ],
            stats: {
                power: "0%",
                torque: "0%",
                time: "7"
            }
        },
        5: {
            title: "Ford Mustang Custom Lighting",
            category: "Lighting",
            date: "November 2022",
            description: "Complete lighting overhaul with custom LED setups, RGB underglow, and custom headlight modifications. Features app-controlled lighting with multiple modes and color options.",
            mods: [
                "Custom LED Headlight Retrofit",
                "RGB Underglow System",
                "App-Controlled Lighting",
                "Custom Taillight Modifications",
                "Engine Bay Lighting",
                "Interior Ambient Lighting",
                "Wireless Control System"
            ],
            stats: {
                power: "0%",
                torque: "0%",
                time: "4"
            }
        },
        6: {
            title: "Porsche 911 Wheel Package",
            category: "Wheels",
            date: "October 2022",
            description: "Premium forged wheel package with performance tire setup. Includes custom color matching, precision balancing, and alignment for optimal performance and aesthetics.",
            mods: [
                "Custom Forged Wheels",
                "Performance Tire Package",
                "Custom Color Finish",
                "Precision Wheel Balancing",
                "Performance Alignment",
                "TPMS Integration",
                "Custom Center Caps"
            ],
            stats: {
                power: "+2%",
                torque: "+2%",
                time: "2"
            }
        },
        7: {
            title: "Subaru WRX STI Tuned",
            category: "Performance",
            date: "September 2022",
            description: "Performance tuning and handling upgrades for a daily-driven WRX STI. Balanced modifications for street performance with occasional track use.",
            mods: [
                "Stage 2 ECU Tuning",
                "Performance Exhaust System",
                "Upgraded Intercooler",
                "Suspension Refresh Kit",
                "Performance Clutch",
                "Short Shifter Installation",
                "Stage 2 Brake Upgrade"
            ],
            stats: {
                power: "+35%",
                torque: "+30%",
                time: "10"
            }
        },
        8: {
            title: "Toyota Supra Matte Wrap",
            category: "Wraps & Paint",
            date: "August 2022",
            description: "Complete matte black wrap with neon green accents. Custom design includes painted brake calipers and matching interior trim pieces.",
            mods: [
                "Full Matte Black Wrap",
                "Neon Green Accent Stripes",
                "Custom Painted Brake Calipers",
                "Window Tint Installation",
                "Interior Trim Customization",
                "Custom Badge Replacement",
                "Paint Protection Film"
            ],
            stats: {
                power: "0%",
                torque: "0%",
                time: "6"
            }
        }
    };
    
    if (galleryViewBtns.length > 0) {
        galleryViewBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const projectId = this.getAttribute('data-id');
                const project = projectData[projectId];
                
                if (project) {
                    // Update modal content
                    document.getElementById('modalTitle').textContent = project.title;
                    document.getElementById('modalCategory').textContent = project.category;
                    document.getElementById('modalDate').textContent = `Completed: ${project.date}`;
                    document.getElementById('modalDescription').textContent = project.description;
                    document.getElementById('modalMainImage').src = `assets/images/car${projectId <= 3 ? projectId : projectId % 3 || 3}.jpg`;
                    
                    // Update modifications list
                    const modsList = document.getElementById('modalMods');
                    modsList.innerHTML = '';
                    project.mods.forEach(mod => {
                        const li = document.createElement('li');
                        li.textContent = mod;
                        modsList.appendChild(li);
                    });
                    
                    // Update stats
                    document.getElementById('modalPower').textContent = project.stats.power;
                    document.getElementById('modalTorque').textContent = project.stats.torque;
                    document.getElementById('modalTime').textContent = project.stats.time;
                    
                    // Update thumbnails
                    modalThumbnails.forEach((thumb, index) => {
                        const imgIndex = index + 1;
                        thumb.src = `assets/images/car${imgIndex <= 3 ? imgIndex : imgIndex % 3 || 3}.jpg`;
                        thumb.classList.remove('active');
                        if (index === 0) {
                            thumb.classList.add('active');
                        }
                        
                        // Add click event to thumbnails
                        thumb.addEventListener('click', function() {
                            modalThumbnails.forEach(t => t.classList.remove('active'));
                            this.classList.add('active');
                            document.getElementById('modalMainImage').src = this.src;
                        });
                    });
                    
                    // Show modal
                    modal.style.display = 'block';
                    document.body.style.overflow = 'hidden';
                }
            });
        });
    }
    
    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Testimonial Slider
    const testimonials = document.querySelectorAll('.testimonial');
    const testimonialDots = document.querySelectorAll('.dot');
    const testimonialPrev = document.querySelector('.testimonial-prev');
    const testimonialNext = document.querySelector('.testimonial-next');
    let currentTestimonial = 0;
    
    if (testimonials.length > 0) {
        function showTestimonial(index) {
            // Hide all testimonials
            testimonials.forEach(testimonial => {
                testimonial.classList.remove('active');
            });
            
            // Remove active class from all dots
            testimonialDots.forEach(dot => {
                dot.classList.remove('active');
            });
            
            // Show current testimonial
            testimonials[index].classList.add('active');
            testimonialDots[index].classList.add('active');
            currentTestimonial = index;
        }
        
        // Dot click events
        testimonialDots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                showTestimonial(index);
            });
        });
        
        // Previous button
        if (testimonialPrev) {
            testimonialPrev.addEventListener('click', function() {
                let index = currentTestimonial - 1;
                if (index < 0) index = testimonials.length - 1;
                showTestimonial(index);
            });
        }
        
        // Next button
        if (testimonialNext) {
            testimonialNext.addEventListener('click', function() {
                let index = currentTestimonial + 1;
                if (index >= testimonials.length) index = 0;
                showTestimonial(index);
            });
        }
        
        // Auto-rotate testimonials
        setInterval(function() {
            let index = currentTestimonial + 1;
            if (index >= testimonials.length) index = 0;
            showTestimonial(index);
        }, 5000);
    }
    
    // Pricing Calculator
    const calculatorCheckboxes = document.querySelectorAll('.calculator-checkboxes input');
    const vehicleTypeSelect = document.getElementById('vehicleType');
    const estimateTotal = document.getElementById('estimateTotal');
    
    // Service base prices
    const servicePrices = {
        ecu: { sedan: 499, suv: 549, sports: 599, luxury: 649 },
        exhaust: { sedan: 899, suv: 999, sports: 1199, luxury: 1299 },
        suspension: { sedan: 899, suv: 1099, sports: 1299, luxury: 1499 },
        wrap: { sedan: 2999, suv: 3499, sports: 3999, luxury: 4499 },
        wheels: { sedan: 1999, suv: 2499, sports: 2999, luxury: 3499 },
        audio: { sedan: 2499, suv: 2799, sports: 2999, luxury: 3299 }
    };
    
    function updateEstimate() {
        let total = 0;
        const vehicleType = vehicleTypeSelect.value;
        
        calculatorCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                const service = checkbox.value;
                total += servicePrices[service][vehicleType] || 0;
            }
        });
        
        // Animate the counter
        const currentTotal = parseInt(estimateTotal.textContent) || 0;
        if (currentTotal !== total) {
            animateCounter(estimateTotal, currentTotal, total);
        }
    }
    
    function animateCounter(element, start, end) {
        const duration = 800;
        const range = end - start;
        const increment = end > start ? 1 : -1;
        const stepTime = Math.abs(Math.floor(duration / range));
        
        let current = start;
        const timer = setInterval(function() {
            current += increment;
            element.textContent = current;
            
            if (current === end) {
                clearInterval(timer);
            }
        }, stepTime);
    }
    
    // Add event listeners for calculator
    if (calculatorCheckboxes.length > 0) {
        calculatorCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateEstimate);
        });
        
        vehicleTypeSelect.addEventListener('change', updateEstimate);
        
        // Initialize calculator
        updateEstimate();
    }
    
    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    if (faqQuestions.length > 0) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const faqItem = this.parentElement;
                const isActive = faqItem.classList.contains('active');
                
                // Close all FAQ items
                document.querySelectorAll('.faq-item').forEach(item => {
                    item.classList.remove('active');
                });
                
                // Open clicked item if it wasn't active
                if (!isActive) {
                    faqItem.classList.add('active');
                }
            });
        });
    }
    
    // Form Submission
    const contactForm = document.getElementById('contactForm');
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple form validation
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const vehicle = document.getElementById('vehicle').value;
            const message = document.getElementById('message').value;
            
            if (name && email && vehicle && message) {
                // Show success message
                showNotification('Thank you for your message! We will contact you within 24 hours.', 'success');
                contactForm.reset();
            } else {
                showNotification('Please fill in all required fields.', 'error');
            }
        });
    }
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple form validation
            const name = document.getElementById('appointment-name').value;
            const email = document.getElementById('appointment-email').value;
            const vehicle = document.getElementById('appointment-vehicle').value;
            const date = document.getElementById('appointment-date').value;
            const time = document.getElementById('appointment-time').value;
            
            if (name && email && vehicle && date && time) {
                // Show success message
                showNotification('Appointment booked successfully! We will send a confirmation email shortly.', 'success');
                appointmentForm.reset();
            } else {
                showNotification('Please fill in all required fields.', 'error');
            }
        });
    }
    
    // Stats Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    function animateStats() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const suffix = stat.textContent.includes('%') ? '%' : '';
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(function() {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current) + suffix;
            }, 16);
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation class
                entry.target.classList.add('reveal', 'active');
                
                // Animate stats if this is the stats section
                if (entry.target.classList.contains('stats')) {
                    animateStats();
                }
                
                // Stop observing after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements with reveal class
    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });
    
    // Load More Button for Gallery
    const loadMoreBtn = document.getElementById('loadMore');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more items
            const loadingText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                // In a real app, this would load more items from a server
                showNotification('More projects loaded successfully!', 'success');
                this.innerHTML = loadingText;
                this.disabled = false;
                this.textContent = 'No More Projects';
                this.disabled = true;
                this.classList.remove('btn-outline');
                this.classList.add('neon-btn');
            }, 1500);
        });
    }
    
    // Tab Switching for Pricing
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button and corresponding content
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }
    
    // Video Play Button
    const videoPlayBtns = document.querySelectorAll('.video-play-btn');
    
    if (videoPlayBtns.length > 0) {
        videoPlayBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Simulate video play
                const videoItem = this.closest('.video-item');
                videoItem.classList.add('playing');
                this.innerHTML = '<i class="fas fa-pause"></i>';
                
                // In a real app, this would play a video
                showNotification('Video playback would start here. This is a demo.', 'info');
            });
        });
    }
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.classList.remove('active');
                    
                    const menuLines = document.querySelectorAll('.menu-line');
                    menuLines[0].style.transform = 'none';
                    menuLines[1].style.opacity = '1';
                    menuLines[2].style.transform = 'none';
                }
            }
        });
    });
    
    // Add neon glow effect to navigation on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.boxShadow = '0 0 15px rgba(0, 243, 255, 0.3)';
            } else {
                navbar.style.boxShadow = '0 0 15px rgba(0, 243, 255, 0.1)';
            }
        }
    });
    
    // Initialize animations on page load
    setTimeout(function() {
        document.body.classList.add('page-transition');
    }, 100);
    
    // Notification System
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => {
            notification.remove();
        });
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            background-color: ${type === 'success' ? 'rgba(0, 255, 157, 0.15)' : 
                           type === 'error' ? 'rgba(255, 0, 85, 0.15)' : 
                           'rgba(0, 243, 255, 0.15)'};
            border: 1px solid ${type === 'success' ? 'var(--neon-green)' : 
                              type === 'error' ? 'var(--neon-red)' : 
                              'var(--neon-blue)'};
            color: var(--text-light);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            min-width: 300px;
            max-width: 400px;
            z-index: 9999;
            backdrop-filter: blur(10px);
            animation: slideInRight 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Add close button event
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', function() {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.3s ease-out';
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
    
    // Add CSS animation for notification
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        .notification-close {
            background: transparent;
            border: none;
            color: var(--text-light);
            font-size: 20px;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        .notification-close:hover {
            background-color: rgba(255, 255, 255, 0.1);
            color: var(--neon-red);
        }
    `;
    document.head.appendChild(notificationStyle);
});

// Utility Functions
function formatPhoneNumber(phone) {
    // Format phone number for display
    const cleaned = ('' + phone).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return phone;
}

function validateEmail(email) {
    // Simple email validation
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function debounce(func, wait) {
    // Debounce function for scroll/resize events
    let timeout;
    return function() {
        const context = this, args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

// Add loading bar on page load
window.addEventListener('load', function() {
    const loadingBar = document.createElement('div');
    loadingBar.className = 'loading-bar';
    document.body.appendChild(loadingBar);
    
    setTimeout(() => {
        loadingBar.style.width = '100%';
        setTimeout(() => {
            loadingBar.style.opacity = '0';
            setTimeout(() => {
                if (loadingBar.parentElement) {
                    loadingBar.remove();
                }
            }, 500);
        }, 300);
    }, 100);
});

// Add neon effect to navigation on hover
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.textShadow = '0 0 10px var(--neon-blue)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.textShadow = 'none';
    });
});

// Add current year to copyright
const currentYear = new Date().getFullYear();
document.querySelectorAll('.copyright').forEach(element => {
    if (element.textContent.includes('2023')) {
        element.textContent = element.textContent.replace('2023', currentYear);
    }
});

// Scroll to top button
function initScrollToTop() {
    // Only add if not on home page hero section
    if (!document.querySelector('.hero')) {
        const scrollBtn = document.createElement('button');
        scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        scrollBtn.className = 'scroll-to-top';
        scrollBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background-color: var(--neon-blue);
            color: var(--primary-dark);
            border: none;
            border-radius: 50%;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
            z-index: 999;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 0 15px rgba(0, 243, 255, 0.5);
        `;
        
        document.body.appendChild(scrollBtn);
        
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        window.addEventListener('scroll', debounce(function() {
            if (window.scrollY > 500) {
                scrollBtn.style.opacity = '1';
                scrollBtn.style.transform = 'translateY(0)';
            } else {
                scrollBtn.style.opacity = '0';
                scrollBtn.style.transform = 'translateY(20px)';
            }
        }, 100));
    }
}

// Initialize scroll to top
initScrollToTop();

// Add ripple effect to buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn') || 
        e.target.classList.contains('filter-btn') || 
        e.target.classList.contains('gallery-view-btn') ||
        e.target.closest('.btn') ||
        e.target.closest('.filter-btn') ||
        e.target.closest('.gallery-view-btn')) {
        
        const button = e.target.classList.contains('btn') || 
                      e.target.classList.contains('filter-btn') || 
                      e.target.classList.contains('gallery-view-btn') ? 
                      e.target : e.target.closest('.btn, .filter-btn, .gallery-view-btn');
        
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        `;
        
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x - size / 2 + 'px';
        ripple.style.top = y - size / 2 + 'px';
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        // Add ripple animation keyframes
        if (!document.querySelector('#ripple-animation')) {
            const style = document.createElement('style');
            style.id = 'ripple-animation';
            style.textContent = `
                @keyframes ripple-animation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            if (ripple.parentElement) {
                ripple.remove();
            }
        }, 600);
    }
});

// Initialize tooltips for service icons
document.querySelectorAll('.feature-icon, .service-icon, .advantage-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(5deg)';
        this.style.boxShadow = '0 0 20px currentColor';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.transform = '';
        this.style.boxShadow = '';
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close modal with Escape key
    if (e.key === 'Escape') {
        const modal = document.getElementById('projectModal');
        if (modal && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
    
    // Navigate testimonials with arrow keys
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const testimonialPrev = document.querySelector('.testimonial-prev');
        const testimonialNext = document.querySelector('.testimonial-next');
        
        if (e.key === 'ArrowLeft' && testimonialPrev) {
            testimonialPrev.click();
        } else if (e.key === 'ArrowRight' && testimonialNext) {
            testimonialNext.click();
        }
    }
});