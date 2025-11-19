// Quantum Motors - Advanced JavaScript with Part 3 Features
class QuantumMotors {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 0;
        this.galleryItems = [];
        this.map = null;
        this.init();
    }

    init() {
        this.handleSplashScreen();
        this.initSmoothScrolling();
        this.initParallax();
        this.initFormValidation();
        this.initScrollAnimations();
        this.initCarConfigurator();
        this.initImageGallery();
        this.initInteractiveMap();
        this.initSearchFunctionality();
        this.initAccordions();
        this.initDynamicContent();
        this.initTechSlider();
    }

    handleSplashScreen() {
        const splash = document.getElementById('quantum-splash');
        if (splash) {
            setTimeout(() => {
                splash.style.opacity = '0';
                setTimeout(() => {
                    splash.style.display = 'none';
                    document.body.style.overflow = 'auto';
                    this.dispatchEvent('quantum:loaded');
                }, 1000);
            }, 2500);
        }
    }

    initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    initParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.getAttribute('data-parallax')) || 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    initFormValidation() {
        const forms = document.querySelectorAll('form[data-quantum-form]');
        forms.forEach(form => {
            this.setupForm(form);
        });
    }

    setupForm(form) {
        const charCounter = form.querySelector('#char-counter');
        const messageTextarea = form.querySelector('#message');
        
        if (charCounter && messageTextarea) {
            messageTextarea.addEventListener('input', (e) => {
                charCounter.textContent = e.target.value.length;
            });
        }

        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                if (input.classList.contains('invalid')) {
                    this.validateField(input);
                }
            });
        });

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (await this.validateEnhancedForm(form)) {
                await this.handleFormSubmission(form);
            }
        });
    }

    async validateEnhancedForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        
        for (let input of inputs) {
            const fieldValid = await this.validateField(input);
            if (!fieldValid) {
                isValid = false;
            }
        }

        return isValid;
    }

    async validateField(field) {
        const value = field.value.trim();
        const errorElement = field.parentNode.querySelector('.error-message');
        
        // Clear previous state
        field.classList.remove('invalid', 'valid');
        if (errorElement) errorElement.textContent = '';

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            this.showFieldError(field, 'This field is required');
            return false;
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showFieldError(field, 'Please enter a valid email address');
                return false;
            }
        }

        // Phone validation
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(value)) {
                this.showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
        }

        // Pattern validation
        if (field.hasAttribute('pattern') && value) {
            const pattern = new RegExp(field.getAttribute('pattern'));
            if (!pattern.test(value)) {
                this.showFieldError(field, 'Please match the requested format');
                return false;
            }
        }

        // Length validation
        if (field.hasAttribute('minlength') && value.length < parseInt(field.getAttribute('minlength'))) {
            this.showFieldError(field, `Minimum ${field.getAttribute('minlength')} characters required`);
            return false;
        }

        // If all validations pass
        field.classList.add('valid');
        return true;
    }

    showFieldError(field, message) {
        field.classList.add('invalid');
        const errorElement = field.parentNode.querySelector('.error-message') || 
                           this.createErrorElement(field.parentNode);
        errorElement.textContent = message;
    }

    createErrorElement(container) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        container.appendChild(errorDiv);
        return errorDiv;
    }

    async handleFormSubmission(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');
        
        // Show loading state
        if (btnText) btnText.textContent = 'Sending...';
        if (btnLoader) btnLoader.style.display = 'block';
        submitBtn.disabled = true;

        try {
            const formData = new FormData(form);
            const response = await this.submitFormData(formData);
            
            if (response.success) {
                this.showFormSuccess(form);
                form.reset();
                
                // Reset character counter
                const charCounter = form.querySelector('#char-counter');
                if (charCounter) charCounter.textContent = '0';
            } else {
                throw new Error(response.message || 'Submission failed');
            }
        } catch (error) {
            this.showNotification('Failed to send message. Please try again.', 'error');
        } finally {
            // Reset button state
            if (btnText) btnText.textContent = 'Send Message';
            if (btnLoader) btnLoader.style.display = 'none';
            submitBtn.disabled = false;
        }
    }

    async submitFormData(formData) {
        // Simulate API call - replace with actual endpoint
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ success: true, message: 'Form submitted successfully' });
            }, 2000);
        });
    }

    showFormSuccess(form) {
        const successElement = document.getElementById('form-success') || 
                             this.createSuccessElement(form.parentNode);
        successElement.style.display = 'flex';
        
        setTimeout(() => {
            successElement.style.display = 'none';
        }, 5000);
    }

    createSuccessElement(container) {
        const successDiv = document.createElement('div');
        successDiv.id = 'form-success';
        successDiv.className = 'success-message';
        successDiv.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>Thank you! Your message has been sent successfully.</span>
        `;
        container.appendChild(successDiv);
        return successDiv;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `quantum-notification quantum-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">×</button>
        `;

        document.body.appendChild(notification);
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('quantum-visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.feature-card, .car-card, .tech-item, .gallery-item').forEach(el => {
            el.classList.add('quantum-hidden');
            observer.observe(el);
        });
    }

    initCarConfigurator() {
        // Advanced car configuration logic would go here
        console.log('Car configurator initialized');
    }

    initImageGallery() {
        this.setupLightbox();
    }

    setupLightbox() {
        const gallery = document.getElementById('lightbox-gallery');
        const modal = document.getElementById('lightbox-modal');
        
        if (!gallery || !modal) return;

        this.galleryItems = Array.from(gallery.querySelectorAll('.gallery-item'));
        
        this.galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                this.openLightbox(index);
            });
        });

        // Lightbox controls
        modal.querySelector('.lightbox-close').addEventListener('click', () => this.closeLightbox());
        modal.querySelector('.lightbox-prev').addEventListener('click', () => this.prevImage());
        modal.querySelector('.lightbox-next').addEventListener('click', () => this.nextImage());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (modal.style.display === 'block') {
                if (e.key === 'Escape') this.closeLightbox();
                if (e.key === 'ArrowLeft') this.prevImage();
                if (e.key === 'ArrowRight') this.nextImage();
            }
        });
    }

    openLightbox(index) {
        const modal = document.getElementById('lightbox-modal');
        const image = modal.querySelector('.lightbox-content');
        const caption = modal.querySelector('.lightbox-caption');
        
        this.currentSlide = index;
        const item = this.galleryItems[index];
        
        image.src = item.getAttribute('data-src');
        caption.textContent = item.querySelector('.gallery-caption').textContent;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        document.getElementById('lightbox-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    prevImage() {
        this.currentSlide = (this.currentSlide - 1 + this.galleryItems.length) % this.galleryItems.length;
        this.openLightbox(this.currentSlide);
    }

    nextImage() {
        this.currentSlide = (this.currentSlide + 1) % this.galleryItems.length;
        this.openLightbox(this.currentSlide);
    }

    initInteractiveMap() {
        if (typeof L !== 'undefined' && document.getElementById('quantum-map')) {
            this.setupQuantumMap();
        }
    }

    setupQuantumMap() {
        this.map = L.map('quantum-map').setView([37.3894, -122.0819], 10);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(this.map);

        // Quantum locations
        const locations = [
            { 
                lat: 37.3894, 
                lng: -122.0819, 
                name: "Quantum HQ", 
                type: "headquarters",
                address: "Innovation District, Silicon Valley"
            },
            { 
                lat: 37.7749, 
                lng: -122.4194, 
                name: "San Francisco Center", 
                type: "immersion",
                address: "Market Street, San Francisco"
            },
            { 
                lat: 37.3382, 
                lng: -121.8863, 
                name: "San Jose Experience", 
                type: "experience",
                address: "Downtown San Jose"
            }
        ];

        locations.forEach(location => {
            const marker = L.marker([location.lat, location.lng]).addTo(this.map);
            marker.bindPopup(`
                <div class="map-popup">
                    <h3>${location.name}</h3>
                    <p>${location.address}</p>
                    <p><em>${location.type === 'headquarters' ? 'Global Headquarters' : 'Quantum Immersion Center'}</em></p>
                    <button class="cta-button-small" onclick="window.location.href='contact.html'">Schedule Visit</button>
                </div>
            `);
        });

        // Map controls
        const locateBtn = document.getElementById('locate-me');
        const resetBtn = document.getElementById('reset-view');

        if (locateBtn) {
            locateBtn.addEventListener('click', () => {
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(position => {
                        this.map.setView([position.coords.latitude, position.coords.longitude], 13);
                        
                        // Add user location marker
                        L.marker([position.coords.latitude, position.coords.longitude])
                         .addTo(this.map)
                         .bindPopup('Your Location')
                         .openPopup();
                    }, (error) => {
                        this.showNotification('Unable to retrieve your location', 'error');
                    });
                } else {
                    this.showNotification('Geolocation is not supported by your browser', 'error');
                }
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.map.setView([37.3894, -122.0819], 10);
            });
        }
    }

    initSearchFunctionality() {
        const searchInput = document.getElementById('search-input');
        const searchResults = document.getElementById('search-results');
        
        if (!searchInput) return;

        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.performSearch(e.target.value);
            }, 300);
        });

        // Close search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                this.hideSearchResults();
            }
        });
    }

    performSearch(query) {
        if (query.length < 2) {
            this.hideSearchResults();
            return;
        }

        const results = this.simulateSearch(query);
        this.displaySearchResults(results);
    }

    simulateSearch(query) {
        // Mock search results - in a real implementation, this would be an API call
        const allResults = [
            { title: "Quantum E-Tron", url: "models.html#e-tron", type: "model" },
            { title: "Quantum S-Series", url: "models.html#s-series", type: "model" },
            { title: "Quantum X", url: "models.html#quantum-x", type: "model" },
            { title: "Battery Technology", url: "technology.html#battery", type: "technology" },
            { title: "Autonomous Driving", url: "technology.html#autonomy", type: "technology" },
            { title: "AI Assistant", url: "technology.html#ai", type: "technology" },
            { title: "Test Drive", url: "experience.html#test-drive", type: "experience" },
            { title: "Immersion Centers", url: "experience.html#immersion", type: "experience" },
            { title: "Ownership Experience", url: "experience.html#ownership", type: "experience" },
            { title: "Contact Us", url: "contact.html", type: "contact" },
            { title: "Schedule Consultation", url: "contact.html#consultation", type: "contact" }
        ];
        
        return allResults.filter(item => 
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.type.toLowerCase().includes(query.toLowerCase())
        );
    }

    displaySearchResults(results) {
        const container = document.getElementById('search-results');
        if (!container) return;

        if (results.length === 0) {
            container.innerHTML = '<div class="search-no-results">No results found</div>';
        } else {
            container.innerHTML = results.map(result => `
                <a href="${result.url}" class="search-result">
                    <span class="result-type ${result.type}">${result.type}</span>
                    <span class="result-title">${result.title}</span>
                </a>
            `).join('');
        }
        
        container.style.display = 'block';
    }

    hideSearchResults() {
        const container = document.getElementById('search-results');
        if (container) container.style.display = 'none';
    }

    initAccordions() {
        document.querySelectorAll('.accordion-header').forEach(header => {
            header.addEventListener('click', () => {
                const accordion = header.parentElement;
                const content = header.nextElementSibling;
                const icon = header.querySelector('i');
                
                // Close all other accordions
                document.querySelectorAll('.accordion').forEach(acc => {
                    if (acc !== accordion) {
                        acc.classList.remove('active');
                        acc.querySelector('.accordion-content').style.maxHeight = '0';
                    }
                });
                
                // Toggle current accordion
                accordion.classList.toggle('active');
                if (accordion.classList.contains('active')) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else {
                    content.style.maxHeight = '0';
                }
            });
        });
    }

    initTechSlider() {
        const track = document.querySelector('.slider-track');
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.querySelector('.slider-btn.prev');
        const nextBtn = document.querySelector('.slider-btn.next');
        
        if (!track || slides.length === 0) return;
        
        this.totalSlides = slides.length;
        let currentSlide = 0;

        const updateSlider = () => {
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update dots
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentSlide = (currentSlide - 1 + this.totalSlides) % this.totalSlides;
                updateSlider();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentSlide = (currentSlide + 1) % this.totalSlides;
                updateSlider();
            });
        }

        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateSlider();
            });
        });

        // Auto-advance slides
        setInterval(() => {
            currentSlide = (currentSlide + 1) % this.totalSlides;
            updateSlider();
        }, 5000);
    }

    initDynamicContent() {
        // Load dynamic content for models page
        if (window.location.pathname.includes('models.html')) {
            this.loadModelComparisons();
        }
    }

    loadModelComparisons() {
        // Simulate loading dynamic content
        setTimeout(() => {
            const comparisonSection = document.getElementById('dynamic-comparison');
            if (comparisonSection) {
                comparisonSection.innerHTML = this.generateComparisonTable();
            }
        }, 1000);
    }

    generateComparisonTable() {
        return `
            <div class="comparison-features">
                <h3>Advanced Feature Comparison</h3>
                <div class="feature-grid">
                    <div class="feature-item">
                        <i class="fas fa-microchip"></i>
                        <span>Quantum AI Processing: 50 TFLOPS</span>
                    </div>
                    <div class="feature-item">
                        <i class="fas fa-bolt"></i>
                        <span>Fast Charging: 15-20 minutes</span>
                    </div>
                    <div class="feature-item">
                        <i class="fas fa-robot"></i>
                        <span>Autonomy Level: 4-5</span>
                    </div>
                    <div class="feature-item">
                        <i class="fas fa-shield-alt"></i>
                        <span>Advanced Safety Systems</span>
                    </div>
                </div>
            </div>
        `;
    }

    dispatchEvent(name, detail = {}) {
        window.dispatchEvent(new CustomEvent(name, { detail }));
    }
}

// Initialize Quantum Motors when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.QuantumMotors = new QuantumMotors();
});