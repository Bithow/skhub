// ==================== SKILLHUB MAIN APPLICATION ====================
// Version: 2.0 - Optimized & Consolidated

// ==================== MODULE 1: CONFIGURATION & CONSTANTS ====================
const CONFIG = {
    // WhatsApp Numbers - Update these with your actual numbers
    ADMIN_WHATSAPP: "256783999418",      // Main admin number
    BUSINESS_WHATSAPP: "256783999418",   // Business inquiries
    
    // Storage Keys
    STORAGE_KEYS: {
        INSTRUCTORS: 'skillhub_instructors',
        COURSES: 'skillhub_courses',
        FREELANCERS: 'skillhub_freelancers',
        USERS: 'skillhub_users',
        NEWSLETTER: 'skillhub_newsletter',
        CONTACT_SUBMISSIONS: 'skillhub_contact_submissions',
        USER_SESSION: 'skillhub_user'
    },
    
    // Animation Durations
    ANIMATION: {
        COUNTER_DURATION: 2000,
        MESSAGE_TIMEOUT: 5000,
        FORM_RESET_DELAY: 3000
    }
};

// ==================== MODULE 2: UTILITY FUNCTIONS ====================
const Utils = {
    // Escape HTML to prevent XSS
    escapeHtml(str) {
        if (!str) return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    },
    
    // Format phone number for WhatsApp
    formatPhoneNumber(phone) {
        return phone.toString().replace(/\s/g, '').replace(/^\+/, '');
    },
    
    // Show temporary message
    showTemporaryMessage(element, message, type = 'success', duration = 5000) {
        if (!element) return;
        element.textContent = message;
        element.className = `${type}`;
        element.style.display = 'block';
        setTimeout(() => {
            element.style.display = 'none';
            element.textContent = '';
        }, duration);
    },
    
    // Debounce function for scroll events
    debounce(func, wait = 100) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

// ==================== MODULE 3: WHATSAPP INTEGRATION (CONSOLIDATED) ====================
const WhatsAppService = {
    // Send message to specific number
    sendToNumber(phoneNumber, message) {
        const cleanPhone = Utils.formatPhoneNumber(phoneNumber);
        const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    },
    
    // Send to admin
    sendToAdmin(message) {
        this.sendToNumber(CONFIG.ADMIN_WHATSAPP, message);
    },
    
    // Send to business
    sendToBusiness(message) {
        this.sendToNumber(CONFIG.BUSINESS_WHATSAPP, message);
    },
    
    // Notify about new instructor registration
    notifyNewInstructor(name, skill, phone) {
        const message = `NEW INSTRUCTOR REGISTRATION:\nName: ${name}\nSkill: ${skill}\nPhone: ${phone}`;
        this.sendToAdmin(message);
    },
    
    // Notify about new freelancer registration
    notifyNewFreelancer(name, skill, phone) {
        const message = `NEW FREELANCER REGISTRATION:\nName: ${name}\nSkill: ${skill}\nPhone: ${phone}`;
        this.sendToAdmin(message);
    },
    
    // Course purchase inquiry
    courseInquiry(courseName, price, instructorName, instructorPhone) {
        const message = `Hi, I'm interested in buying the course "${courseName}" for $${price} taught by ${instructorName}. Please guide me for payment.`;
        this.sendToNumber(instructorPhone || CONFIG.ADMIN_WHATSAPP, message);
    },
    
    // Contact freelancer
    contactFreelancer(name, phone, skill) {
        const message = `Hi ${name}, I found your profile on SkillHub (${skill}). I'm interested in hiring your services. Let's discuss!`;
        this.sendToNumber(phone, message);
    },
    
    // General course inquiry
    generalCourseInquiry() {
        const message = "Hello, I want to buy a course on SkillHub. Please share available courses and payment methods.";
        this.sendToAdmin(message);
    },
    
    // Contact form submission
    submitContactForm(name, email, phone, subject, message) {
        const subjectText = this.getSubjectText(subject);
        const whatsappMessage = `*New Contact Form Submission - SkillHub*\n\n*Name:* ${name}\n*Email:* ${email}\n*Phone:* ${phone || 'Not provided'}\n*Subject:* ${subjectText}\n*Message:* \n${message}\n\n*Sent from SkillHub Website Contact Form*`;
        this.sendToBusiness(whatsappMessage);
    },
    
    getSubjectText(subjectValue) {
        const subjects = {
            'course': 'Course Inquiry',
            'instructor': 'Become Instructor',
            'freelancer': 'Freelancer Registration',
            'support': 'Technical Support',
            'other': 'Other Inquiry'
        };
        return subjects[subjectValue] || subjectValue;
    }
};

// ==================== MODULE 4: STORAGE MANAGEMENT ====================
const StorageManager = {
    // Generic get/set
    get(key, defaultValue = null) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    },
    
    set(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },
    
    // Course specific
    getCourses() {
        const courses = this.get(CONFIG.STORAGE_KEYS.COURSES);
        if (!courses || courses.length === 0) {
            return this.getSampleCourses();
        }
        return courses;
    },
    
    getSampleCourses() {
        const sampleCourses = [
            { id: 101, title: "Full-Stack Web Dev Bootcamp", instructorName: "Biruk T.", price: 49.99, description: "HTML, CSS, JavaScript, React, Node.js, MongoDB. Build real-world projects from scratch.", instructorPhone: "+251901234567" },
            { id: 102, title: "Graphic Design Masterclass", instructorName: "Meron A.", price: 29.99, description: "Master Photoshop, Illustrator, Canva. Create stunning logos, social media graphics, and branding materials.", instructorPhone: "+251911223344" },
            { id: 103, title: "Digital Marketing Essentials", instructorName: "Dawit K.", price: 39.99, description: "SEO, Social Media Marketing, Google Ads, Content Strategy. Grow your business online.", instructorPhone: "+251922334455" }
        ];
        this.saveCourses(sampleCourses);
        return sampleCourses;
    },
    
    saveCourses(courses) {
        this.set(CONFIG.STORAGE_KEYS.COURSES, courses);
    },
    
    // Freelancer specific
    getFreelancers() {
        const freelancers = this.get(CONFIG.STORAGE_KEYS.FREELANCERS);
        if (!freelancers || freelancers.length === 0) {
            return this.getSampleFreelancers();
        }
        return freelancers;
    },
    
    getSampleFreelancers() {
        const sampleFreelancers = [
            { id: 201, name: "Helen G.", skill: "Web Development", portfolio: "https://github.com/helen", phone: "+251922334455", services: "React, Node.js, API integration, Full-stack apps" },
            { id: 202, name: "Samuel K.", skill: "Graphic Design", portfolio: "https://behance.net/samuel", phone: "+251933445566", services: "Logo Design, Branding, Flyers, Social Media Graphics" },
            { id: 203, name: "Ruth M.", skill: "Content Writing", portfolio: "https://linkedin.com/in/ruth", phone: "+251944556677", services: "SEO Articles, Blog Posts, Copywriting, Editing" }
        ];
        this.saveFreelancers(sampleFreelancers);
        return sampleFreelancers;
    },
    
    saveFreelancers(freelancers) {
        this.set(CONFIG.STORAGE_KEYS.FREELANCERS, freelancers);
    },
    
    addFreelancer(freelancer) {
        const freelancers = this.getFreelancers();
        freelancers.push(freelancer);
        this.saveFreelancers(freelancers);
    },
    
    // Instructor specific
    getInstructors() {
        return this.get(CONFIG.STORAGE_KEYS.INSTRUCTORS, []);
    },
    
    saveInstructors(instructors) {
        this.set(CONFIG.STORAGE_KEYS.INSTRUCTORS, instructors);
    },
    
    addInstructor(instructor) {
        const instructors = this.getInstructors();
        instructors.push(instructor);
        this.saveInstructors(instructors);
    },
    
    addCourse(course) {
        const courses = this.getCourses();
        courses.push(course);
        this.saveCourses(courses);
    },
    
    // Newsletter
    addNewsletterSubscriber(email) {
        const subscribers = this.get(CONFIG.STORAGE_KEYS.NEWSLETTER, []);
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            this.set(CONFIG.STORAGE_KEYS.NEWSLETTER, subscribers);
            return true;
        }
        return false;
    },
    
    // Contact submissions
    saveContactSubmission(data) {
        const submissions = this.get(CONFIG.STORAGE_KEYS.CONTACT_SUBMISSIONS, []);
        submissions.push({ ...data, id: Date.now(), timestamp: new Date().toISOString() });
        this.set(CONFIG.STORAGE_KEYS.CONTACT_SUBMISSIONS, submissions);
    },
    
    // User management
    saveUser(user) {
        const users = this.get(CONFIG.STORAGE_KEYS.USERS, []);
        users.push(user);
        this.set(CONFIG.STORAGE_KEYS.USERS, users);
    },
    
    findUserByEmail(email) {
        const users = this.get(CONFIG.STORAGE_KEYS.USERS, []);
        return users.find(u => u.email === email);
    },
    
    saveUserSession(user) {
        this.set(CONFIG.STORAGE_KEYS.USER_SESSION, user);
    },
    
    getUserSession() {
        return this.get(CONFIG.STORAGE_KEYS.USER_SESSION);
    }
};

// ==================== MODULE 5: COURSE MANAGEMENT ====================
const CourseManager = {
    courses: [],
    container: null,
    
    init() {
        this.courses = StorageManager.getCourses();
        this.container = document.getElementById('coursesListContainer');
    },
    
    render() {
        if (!this.container) return;
        
        if (this.courses.length === 0) {
            this.container.innerHTML = '<div class="no-data" style="text-align: center; padding: 3rem;">No courses available yet. Become the first instructor!</div>';
            this.container.classList.remove('hidden');
            return;
        }
        
        this.container.innerHTML = this.courses.map(course => `
            <div class="course-card">
                <h3>${Utils.escapeHtml(course.title)}</h3>
                <div class="instructor"><i class="fas fa-chalkboard-user"></i> ${Utils.escapeHtml(course.instructorName)}</div>
                <div class="price">$${course.price}</div>
                <button onclick="CourseManager.viewDetails(${course.id})" class="btn btn-purple">
                    <i class="fas fa-info-circle"></i> View Details
                </button>
            </div>
        `).join('');
        this.container.classList.remove('hidden');
    },
    
    viewDetails(courseId) {
        const course = this.courses.find(c => c.id === courseId);
        if (!course) return;
        
        const modal = document.getElementById('courseModal');
        const modalBody = document.getElementById('modalBody');
        
        modalBody.innerHTML = `
            <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">${Utils.escapeHtml(course.title)}</h2>
            <p style="margin-bottom: 0.5rem;"><strong>Instructor:</strong> ${Utils.escapeHtml(course.instructorName)}</p>
            <p style="margin-bottom: 1rem;"><strong>Description:</strong> ${Utils.escapeHtml(course.description)}</p>
            <p style="font-size: 1.75rem; font-weight: bold; color: #10b981; margin-bottom: 1.5rem;">$${course.price}</p>
            <button id="modalBuyBtn" class="btn btn-green btn-full">
                <i class="fab fa-whatsapp"></i> Buy via WhatsApp
            </button>
        `;
        
        modal.style.display = 'flex';
        
        document.getElementById('modalBuyBtn').addEventListener('click', () => {
            WhatsAppService.courseInquiry(course.title, course.price, course.instructorName, course.instructorPhone);
        });
    },
    
    addCourse(courseData) {
        const newCourse = {
            id: Date.now(),
            ...courseData
        };
        this.courses.push(newCourse);
        StorageManager.saveCourses(this.courses);
    },
    
    showView() {
        UIHelper.hideAllContainers();
        this.render();
    }
};

// ==================== MODULE 6: FREELANCER MANAGEMENT ====================
const FreelancerManager = {
    freelancers: [],
    currentFilter: '',
    
    init() {
        this.freelancers = StorageManager.getFreelancers();
    },
    
    render(filterSkill = "") {
        const container = document.getElementById('freelancerProfilesList');
        if (!container) return;
        
        let filtered = [...this.freelancers];
        if (filterSkill.trim() !== "") {
            filtered = this.freelancers.filter(f => f.skill.toLowerCase().includes(filterSkill.toLowerCase()));
        }
        
        if (filtered.length === 0) {
            container.innerHTML = `<div class="no-data" style="text-align: center; padding: 3rem;">No freelancers found matching "${Utils.escapeHtml(filterSkill)}"</div>`;
            return;
        }
        
        container.innerHTML = filtered.map(f => `
            <div class="freelancer-card">
                <h3>${Utils.escapeHtml(f.name)}</h3>
                <div class="skill"><i class="fas fa-code"></i> ${Utils.escapeHtml(f.skill)}</div>
                <p style="color: #6b7280; margin: 0.5rem 0;">${Utils.escapeHtml(f.services)}</p>
                ${f.portfolio ? `<a href="${Utils.escapeHtml(f.portfolio)}" target="_blank" class="portfolio-link" style="display: inline-block; margin: 0.5rem 0; color: #3b82f6; text-decoration: none;"><i class="fas fa-external-link-alt"></i> View Portfolio</a>` : ''}
                <button onclick="FreelancerManager.contact('${Utils.escapeHtml(f.name)}', '${Utils.escapeHtml(f.phone)}', '${Utils.escapeHtml(f.skill)}')" class="btn btn-yellow btn-full" style="margin-top: 1rem;">
                    <i class="fab fa-whatsapp"></i> Contact via WhatsApp
                </button>
            </div>
        `).join('');
    },
    
    contact(name, phone, skill) {
        WhatsAppService.contactFreelancer(name, phone, skill);
    },
    
    addFreelancer(freelancerData) {
        const newFreelancer = {
            id: Date.now(),
            ...freelancerData,
            services: `Offering ${freelancerData.skill} services`
        };
        this.freelancers.push(newFreelancer);
        StorageManager.saveFreelancers(this.freelancers);
    },
    
    showHire() {
        UIHelper.hideAllContainers();
        document.getElementById('freelancerHireContainer').classList.remove('hidden');
        this.render();
    },
    
    filter(skill) {
        this.currentFilter = skill;
        this.render(skill);
    },
    
    resetFilter() {
        this.currentFilter = '';
        this.render();
    }
};

// ==================== MODULE 7: UI HELPER FUNCTIONS ====================
const UIHelper = {
    hideAllContainers() {
        const containers = [
            'instructorFormCard',
            'coursesListContainer',
            'freelancerFormCard',
            'freelancerHireContainer'
        ];
        containers.forEach(id => {
            const element = document.getElementById(id);
            if (element) element.classList.add('hidden');
        });
    },
    
    showMessage(element, message, type = 'success') {
        if (!element) return;
        element.textContent = message;
        element.className = `${type}`;
        element.style.display = 'block';
        setTimeout(() => {
            element.style.display = 'none';
        }, CONFIG.ANIMATION.MESSAGE_TIMEOUT);
    }
};

// ==================== MODULE 8: FORM HANDLERS ====================
const FormHandlers = {
    // Instructor Registration
    initInstructorForm() {
        const form = document.getElementById('instructorRegisterForm');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('instName').value;
            const email = document.getElementById('instEmail').value;
            const phone = document.getElementById('instPhone').value;
            const skill = document.getElementById('instSkill').value;
            const experience = document.getElementById('instExperience').value;
            
            // Save instructor
            StorageManager.addInstructor({ id: Date.now(), name, email, phone, skill, experience });
            
            // Create and save course
            const newCourse = {
                title: `${skill} Course by ${name}`,
                instructorName: name,
                price: 39.99,
                description: experience.substring(0, 200),
                instructorPhone: phone
            };
            CourseManager.addCourse(newCourse);
            
            // Show success and notify via WhatsApp
            UIHelper.showMessage(document.getElementById('instructorSuccessMsg'), '✅ Registration successful! Your course has been added.');
            WhatsAppService.notifyNewInstructor(name, skill, phone);
            
            form.reset();
            setTimeout(() => {
                document.getElementById('instructorFormCard').classList.add('hidden');
            }, CONFIG.ANIMATION.FORM_RESET_DELAY);
        });
    },
    
    // Freelancer Registration
    initFreelancerForm() {
        const form = document.getElementById('freelancerRegForm');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('freeName').value;
            const skill = document.getElementById('freeSkill').value;
            const portfolio = document.getElementById('freePortfolio').value;
            const phone = document.getElementById('freePhone').value;
            
            FreelancerManager.addFreelancer({ name, skill, portfolio, phone });
            
            UIHelper.showMessage(document.getElementById('freelancerSuccessMsg'), '✅ Freelancer registered! You will appear in the hire section.');
            WhatsAppService.notifyNewFreelancer(name, skill, phone);
            
            form.reset();
            setTimeout(() => {
                document.getElementById('freelancerFormCard').classList.add('hidden');
            }, CONFIG.ANIMATION.FORM_RESET_DELAY);
        });
    },
    
    // Contact Form
    initContactForm() {
        const form = document.getElementById('contactForm');
        const messageEl = document.getElementById('contactFormMessage');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const phone = document.getElementById('contactPhone').value;
            const subject = document.getElementById('contactSubject').value;
            const message = document.getElementById('contactMessage').value;
            
            if (!name || !email || !subject || !message) {
                UIHelper.showMessage(messageEl, 'Please fill in all required fields', 'error');
                return;
            }
            
            if (!email.includes('@') || !email.includes('.')) {
                UIHelper.showMessage(messageEl, 'Please enter a valid email address', 'error');
                return;
            }
            
            WhatsAppService.submitContactForm(name, email, phone, subject, message);
            StorageManager.saveContactSubmission({ name, email, phone, subject, message });
            
            UIHelper.showMessage(messageEl, '✓ Message sent! You will be redirected to WhatsApp.', 'success');
            form.reset();
        });
    },
    
    // Newsletter Form
    initNewsletterForm() {
        const form = document.getElementById('newsletterForm');
        const messageEl = document.getElementById('newsletterMessage');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('newsletterEmail').value;
            
            if (!email || !email.includes('@') || !email.includes('.')) {
                UIHelper.showMessage(messageEl, 'Please enter a valid email address', 'error');
                return;
            }
            
            const added = StorageManager.addNewsletterSubscriber(email);
            if (added) {
                UIHelper.showMessage(messageEl, '✓ Thanks for subscribing! You\'ll receive our latest updates.', 'success');
                document.getElementById('newsletterEmail').value = '';
            } else {
                UIHelper.showMessage(messageEl, 'This email is already subscribed!', 'error');
            }
        });
    },
    
    // Login Form
    initLoginForm() {
        const form = document.getElementById('loginFormElement');
        const messageEl = document.getElementById('authMessage');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            const role = document.getElementById('loginSelectedRole').value;
            
            if (!email || !password) {
                UIHelper.showMessage(messageEl, 'Please fill in all fields', 'error');
                return;
            }
            
            if (password.length < 6) {
                UIHelper.showMessage(messageEl, 'Password must be at least 6 characters', 'error');
                return;
            }
            
            if (rememberMe) {
                StorageManager.saveUserSession({ email, role, loggedIn: true });
            }
            
            UIHelper.showMessage(messageEl, `✅ Welcome back, ${role}! You have successfully logged in.`, 'success');
            form.reset();
        });
    },
    
    // Register Form
    initRegisterForm() {
        const form = document.getElementById('registerFormElement');
        const messageEl = document.getElementById('authMessage');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const fullName = document.getElementById('regFullName').value;
            const email = document.getElementById('regEmail').value;
            const phone = document.getElementById('regPhone').value;
            const password = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('regConfirmPassword').value;
            const agreeTerms = document.getElementById('agreeTerms').checked;
            const role = document.getElementById('regSelectedRole').value;
            
            if (!fullName || !email || !password || !confirmPassword) {
                UIHelper.showMessage(messageEl, 'Please fill in all required fields', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                UIHelper.showMessage(messageEl, 'Passwords do not match', 'error');
                return;
            }
            
            if (!agreeTerms) {
                UIHelper.showMessage(messageEl, 'Please agree to the Terms of Service', 'error');
                return;
            }
            
            if (StorageManager.findUserByEmail(email)) {
                UIHelper.showMessage(messageEl, 'User with this email already exists. Please login instead.', 'error');
                return;
            }
            
            StorageManager.saveUser({ id: Date.now(), fullName, email, phone, password, role, registeredAt: new Date().toISOString() });
            UIHelper.showMessage(messageEl, `🎉 Welcome to SkillHub, ${fullName}! Your ${role} account has been created successfully.`, 'success');
            
            form.reset();
            
            // Switch to login tab
            setTimeout(() => {
                document.querySelector('.auth-tab[data-tab="login"]')?.click();
                document.getElementById('loginEmail').value = email;
            }, 2000);
        });
    }
};

// ==================== MODULE 9: ANIMATIONS & EFFECTS ====================
let animationIntervals = [];

const AnimationManager = {
    init() {
        this.initCounters();
        this.initScrollReveal();
        this.initGlowEffect();
        this.initParticles();
    },
    
    initCounters() {
        const counters = document.querySelectorAll('.about-stats .stat-number');
        let animated = false;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    counters.forEach(counter => {
                        const target = parseInt(counter.getAttribute('data-count'));
                        this.animateCounter(counter, target);
                    });
                    animated = true;
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });
        
        if (counters.length > 0) observer.observe(counters[0]);
    },
    
    animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
        animationIntervals.push(timer);
    },
    
    initScrollReveal() {
        const elements = document.querySelectorAll('.feature-box, .mission-card, .value-item, .footer-section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'all 0.6s ease';
            observer.observe(element);
        });
    },
    
    initGlowEffect() {
        const stats = document.querySelectorAll('.stat-number');
        const timer = setInterval(() => {
            stats.forEach(stat => {
                stat.style.textShadow = '0 0 10px rgba(251, 191, 36, 0.5)';
                setTimeout(() => {
                    stat.style.textShadow = 'none';
                }, 500);
            });
        }, 3000);
        animationIntervals.push(timer);
    },
    
    initParticles() {
        const sections = ['.about-section', '.contact-section', '.footer'];
        sections.forEach(selector => {
            const section = document.querySelector(selector);
            if (section) this.createParticles(section);
        });
    },
    
    createParticles(container) {
        const particleCount = 30;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: linear-gradient(135deg, #2563eb, #fbbf24);
                border-radius: 50%;
                pointer-events: none;
                opacity: 0;
                animation: floatParticle ${Math.random() * 15 + 10}s linear infinite;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 5}s;
            `;
            container.appendChild(particle);
        }
    },
    
    cleanup() {
        animationIntervals.forEach(interval => clearInterval(interval));
        animationIntervals = [];
    }
};

// ==================== MODULE 10: NAVIGATION & UI INTERACTIONS ====================
const NavigationManager = {
    init() {
        this.initNavbarScroll();
        this.initHamburgerMenu();
        this.initActiveLinkHighlight();
        this.initSmoothScroll();
        this.initBackToTop();
        this.initCopyToClipboard();
        this.initSocialLinks();
        this.initContactClickHandlers();
    },
    
    initNavbarScroll() {
        window.addEventListener('scroll', Utils.debounce(() => {
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                navbar.classList.toggle('scrolled', window.scrollY > 50);
            }
        }));
    },
    
    initHamburgerMenu() {
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        
        if (hamburger && navLinks) {
            const toggleMenu = () => {
                hamburger.classList.toggle('active');
                navLinks.classList.toggle('active');
                document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
            };
            
            hamburger.addEventListener('click', toggleMenu);
            
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    if (navLinks.classList.contains('active')) toggleMenu();
                });
            });
            
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && navLinks.classList.contains('active')) toggleMenu();
            });
            
            window.addEventListener('resize', () => {
                if (window.innerWidth > 968 && navLinks.classList.contains('active')) toggleMenu();
            });
        }
    },
    
    initActiveLinkHighlight() {
        const setActive = () => {
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-link');
            let current = '';
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.clientHeight;
                if (scrollPos >= top && scrollPos < top + height) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href && href === `#${current}`) link.classList.add('active');
            });
        };
        
        window.addEventListener('scroll', Utils.debounce(setActive));
        setActive();
    },
    
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (targetId === '#') return;
                
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    },
    
    initBackToTop() {
        const backBtn = document.getElementById('backToTop');
        if (!backBtn) return;
        
        window.addEventListener('scroll', Utils.debounce(() => {
            backBtn.style.opacity = window.scrollY > 300 ? '1' : '0';
            backBtn.style.visibility = window.scrollY > 300 ? 'visible' : 'hidden';
        }));
        
        backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    },
    
    initCopyToClipboard() {
        document.querySelectorAll('.contact-value').forEach(value => {
            value.style.cursor = 'pointer';
            value.title = 'Click to copy';
            value.addEventListener('click', async () => {
                const text = value.textContent;
                try {
                    await navigator.clipboard.writeText(text);
                    const original = value.textContent;
                    value.textContent = '✓ Copied!';
                    value.style.color = '#10b981';
                    setTimeout(() => {
                        value.textContent = original;
                        value.style.color = '#ffffff';
                    }, 2000);
                } catch (err) { console.error('Copy failed:', err); }
            });
        });
    },
    
    initSocialLinks() {
        const platforms = {
            facebook: 'https://facebook.com/skillhub',
            twitter: 'https://twitter.com/skillhub',
            instagram: 'https://instagram.com/skillhub',
            linkedin: 'https://linkedin.com/company/skillhub',
            youtube: 'https://youtube.com/skillhub'
        };
        
        document.querySelectorAll('.social-link, .social-icon').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const platform = Object.keys(platforms).find(p => link.classList.contains(p));
                if (platform && platforms[platform]) window.open(platforms[platform], '_blank');
            });
        });
    },
    
    initContactClickHandlers() {
        const whatsappItem = document.querySelector('.contact-item.whatsapp');
        if (whatsappItem) {
            whatsappItem.addEventListener('click', () => WhatsAppService.sendToBusiness("Hello SkillHub! I have a question about your services."));
        }
        
        const emailItem = document.querySelector('.contact-item.email');
        if (emailItem) {
            emailItem.addEventListener('click', () => window.location.href = 'mailto:hello@skillhub.com?subject=Inquiry from SkillHub Website');
        }
        
        const locationItem = document.querySelector('.contact-item.location');
        if (locationItem) {
            locationItem.addEventListener('click', () => window.open('https://maps.google.com/?q=Ethiopia', '_blank'));
        }
    }
};

// ==================== MODULE 11: AUTH UI HANDLERS ====================
const AuthUI = {
    init() {
        this.initTabs();
        this.initRoleButtons();
        this.initPasswordToggles();
        this.initForgotPassword();
        this.initKeyboardShortcuts();
    },
    
    initTabs() {
        const tabs = document.querySelectorAll('.auth-tab');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                const isLogin = tab.getAttribute('data-tab') === 'login';
                loginForm.classList.toggle('active', isLogin);
                registerForm.classList.toggle('active', !isLogin);
            });
        });
    },
    
    initRoleButtons() {
        // Login role buttons
        document.querySelectorAll('#loginForm .role-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#loginForm .role-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById('loginSelectedRole').value = btn.getAttribute('data-role');
            });
        });
        
        // Register role buttons
        document.querySelectorAll('#registerForm .role-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#registerForm .role-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById('regSelectedRole').value = btn.getAttribute('data-role-reg');
            });
        });
    },
    
    initPasswordToggles() {
        document.querySelectorAll('.toggle-password').forEach(toggle => {
            toggle.addEventListener('click', () => {
                const input = document.getElementById(toggle.getAttribute('data-target'));
                const icon = toggle.querySelector('i');
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.replace('fa-eye', 'fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.replace('fa-eye-slash', 'fa-eye');
                }
            });
        });
    },
    
    initForgotPassword() {
        document.querySelectorAll('.forgot-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                UIHelper.showMessage(document.getElementById('authMessage'), '📧 Password reset link sent to your email (Demo feature).', 'success');
            });
        });
    },
    
    initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'l') {
                e.preventDefault();
                document.querySelector('.auth-tab[data-tab="login"]')?.click();
                document.getElementById('loginEmail')?.focus();
            }
            if (e.ctrlKey && e.key === 'r') {
                e.preventDefault();
                document.querySelector('.auth-tab[data-tab="register"]')?.click();
                document.getElementById('regFullName')?.focus();
            }
        });
    }
};

// ==================== MODULE 12: BUTTON HANDLERS ====================
const ButtonHandlers = {
    init() {
        document.getElementById('showInstructorFormBtn')?.addEventListener('click', () => {
            UIHelper.hideAllContainers();
            document.getElementById('instructorFormCard').classList.remove('hidden');
        });
        
        document.getElementById('buyCourseRedirectBtn')?.addEventListener('click', () => {
            WhatsAppService.generalCourseInquiry();
        });
        
        document.getElementById('viewCoursesBtn')?.addEventListener('click', () => {
            CourseManager.showView();
        });
        
        document.getElementById('showFreelancerFormBtn')?.addEventListener('click', () => {
            UIHelper.hideAllContainers();
            document.getElementById('freelancerFormCard').classList.remove('hidden');
        });
        
        document.getElementById('hireFreelancerBtn')?.addEventListener('click', () => {
            FreelancerManager.showHire();
        });
        
        document.getElementById('filterSkillBtn')?.addEventListener('click', () => {
            FreelancerManager.filter(document.getElementById('skillFilterInput').value);
        });
        
        document.getElementById('resetFilterBtn')?.addEventListener('click', () => {
            document.getElementById('skillFilterInput').value = '';
            FreelancerManager.resetFilter();
        });
        
        document.querySelector('.modal-close')?.addEventListener('click', () => {
            document.getElementById('courseModal').style.display = 'none';
        });
        
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('courseModal');
            if (e.target === modal) modal.style.display = 'none';
        });
    }
};

// ==================== MODULE 13: INITIALIZATION ====================
// Make globally accessible functions
window.CourseManager = CourseManager;
window.FreelancerManager = FreelancerManager;
window.WhatsAppService = WhatsAppService;

// Single DOMContentLoaded listener
document.addEventListener('DOMContentLoaded', () => {
    // Initialize data modules
    CourseManager.init();
    FreelancerManager.init();
    
    // Initialize form handlers
    FormHandlers.initInstructorForm();
    FormHandlers.initFreelancerForm();
    FormHandlers.initContactForm();
    FormHandlers.initNewsletterForm();
    FormHandlers.initLoginForm();
    FormHandlers.initRegisterForm();
    
    // Initialize UI components
    NavigationManager.init();
    AuthUI.init();
    ButtonHandlers.init();
    AnimationManager.init();
    
    // Set default active roles
    document.querySelector('#loginForm .role-btn')?.classList.add('active');
    document.querySelector('#registerForm .role-btn')?.classList.add('active');
    
    // Check for existing session
    const savedUser = StorageManager.getUserSession();
    if (savedUser?.loggedIn) {
        console.log(`Welcome back, ${savedUser.email}`);
    }
    
    // Update copyright year
    const copyright = document.querySelector('.copyright');
    if (copyright) {
        copyright.innerHTML = copyright.innerHTML.replace('2025', new Date().getFullYear());
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    AnimationManager.cleanup();
});

// Add particle animation styles if not present
if (!document.querySelector('#skillhub-animation-styles')) {
    const style = document.createElement('style');
    style.id = 'skillhub-animation-styles';
    style.textContent = `
        @keyframes floatParticle {
            0% { opacity: 0; transform: translateY(0) translateX(0); }
            10% { opacity: 0.5; }
            90% { opacity: 0.5; }
            100% { opacity: 0; transform: translateY(-100vh) translateX(20px); }
        }
        .revealed { opacity: 1 !important; transform: translateY(0) !important; }
    `;
    document.head.appendChild(style);
}