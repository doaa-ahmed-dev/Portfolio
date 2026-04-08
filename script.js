// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Initialize all components
    initPreloader();
    initCursor();
    initTyped();
    initNavbar();
    initTheme();
    initStats();
    initSkills();
    initCertificates();
    initProjects();
    initContactForm();
    initBackToTop();
    initDownloadCV();
    initUltimateJourney();
});

// Preloader
function initPreloader() {
    const preloader = document.querySelector('.preloader');

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    });
}

// Custom Cursor
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    if (!cursor || !follower) return;

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        setTimeout(() => {
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        }, 100);
    });

    // Hover effect on links and buttons
    const hoverElements = document.querySelectorAll('a, button, .project-card, .cert-card');

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });
}

// Typed.js Animation
function initTyped() {
    const typedElement = document.querySelector('.typed-text');

    if (!typedElement) return;

    new Typed('.typed-text', {
        strings: [
            'Front-End Developer',
            'UI Developer',
            'HTML/CSS Expert',
            'JavaScript Developer',
            'Bootstrap Specialist',
            'Tailwind CSS Developer',
            'Problem Solver'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true
    });
}

// Navbar Scroll Effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link based on scroll
        updateActiveLink();
    });

    // Mobile menu
    menuBtn?.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Update active link based on scroll
function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Theme Toggle
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.setAttribute('data-theme', savedTheme);
        icon.className = savedTheme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        icon.className = newTheme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
    });
}

// Stats Counter
function initStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const animateStat = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                element.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                animateStat(statNumber);
                observer.unobserve(statNumber);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

function initSkills() {
    const skillsData = [
        { name: 'HTML5', level: 98 },
        { name: 'CSS3', level: 95 },
        { name: 'JavaScript', level: 82 },
        { name: 'Bootstrap', level: 85 },
        { name: 'Tailwind', level: 80 },
        { name: 'Git/GitHub', level: 80 },
        { name: 'UI/UX Design', level: 85 },
        { name: 'Problem Solving', level: 80 },
        { name: 'SEO Basics', level: 85 },
        { name: 'ICT Concepts', level: 90 }
    ];

    const skillsContainer = document.getElementById('skillsContainer');
    const skillBarsContainer = document.getElementById('skillBars');

    if (!skillsContainer || !skillBarsContainer) return;

    // 1. Render All Tags
    skillsContainer.innerHTML = skillsData.map(skill =>
        `<span class="skill-tag" data-aos="fade-up">${skill.name}</span>`
    ).join('');

    // 2. Render Progress Bars
    skillBarsContainer.innerHTML = skillsData.map(skill => `
        <div class="skill-bar-item">
            <div class="skill-bar-info">
                <span>${skill.name}</span>
                <span>${skill.level}%</span>
            </div>
            <div class="skill-bar-progress">
                <div class="skill-bar-fill" data-level="${skill.level}"></div>
            </div>
        </div>
    `).join('');

    // 3. Optimized Animation Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.getAttribute('data-level') + '%';
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.skill-bar-fill').forEach(bar => observer.observe(bar));
}

// نادِ على الدالة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initSkills);

function initCertificates() {
    const certificatesData = [
        {
            image: 'imgs/cer sci-code.jpeg',
            badge: 'Python Basics',
            title: 'Python Programming',
            issuer: 'Sci-Code Academy',
            description: 'Successfully completed Python Basics Course.',
            link: '#'
        },
        {
            image: 'imgs/js.png',
            badge: '40 Hour Course',
            title: 'JavaScript Development',
            issuer: 'New Horizons Computer Learning Center',
            description: 'Comprehensive JavaScript programming course covering ES6+, DOM manipulation, and modern JavaScript concepts.',
            date: 'August 2025',
            instructor: 'Maged Yaseen',
            link: '#'
        },
        {
            image: 'imgs/cer horizons.jpeg',
            badge: '32 Hour Course',
            title: 'HTML & CSS3',
            issuer: 'New Horizons Computer Learning Center',
            description: 'Professional certification in HTML5 and CSS3 fundamentals.',
            date: 'July 2025',
            link: '#'
        },
        {
            image: 'imgs/cer we.jpeg',
            badge: 'Academic Excellence - Term 1',
            title: 'WE School of Applied Technology',
            description: 'Certificate of academic excellence for ranking 2nd place in First Semester.',
            date: 'First Semester 2024/2025',
            link: '#'
        },
        {
            image: 'imgs/bootstrap.jpeg',
            badge: '16 Hour Course',
            title: 'Bootstrap',
            issuer: 'INTRAST & New Horizons',
            description: 'Completed Bootstrap framework training with Maged Yaseen.',
            date: 'September 2025',
            link: '#'
        },
        {
            image: 'imgs/creativa.jpeg',
            badge: '🏆 Hackathon Achievement',
            title: 'Damanhour City Hackathon',
            issuer: 'Creativa Hub Damanhour',
            description: 'Successfully completed the Damanhour City Hackathon with 49 hours of intensive work from 24/1/2026 to 8/2/2026.',
            date: '8/2/2026',
            link: '#'
        },
        {
            image: 'imgs/WhatsApp Image 2026-02-22 at 17.11.50 (2).jpeg',
            badge: '🏆 First Place Winner',
            title: 'Front-End Development',
            issuer: 'Sci-Code Academy',
            description: '<strong>First Place - First Scheduled Front-End Project Competition</strong><br>Completed full Front-End track and won first place.',
            date: '2025',
            link: '#'
        },
        {
            image: 'imgs/WhatsApp Image 2026-03-05 at 16.21.15.jpeg',
            badge: 'Academic Excellence - Final',
            title: 'WE School of Applied Technology',
            description: '<strong>Certificate of Appreciation</strong><br>For achieving 1st place - General Section (Final Exams)',
            date: 'End of Year 2024/2025',
            signature: 'Executive Director: Hossam Ammar<br>Academic Director: Omima Shalabi',
            link: '#'
        },
        {
            image: 'imgs/WhatsApp Image 2026-02-22 at 17.11.50.jpeg',
            badge: 'National Competition',
            title: 'DIGITOPIA 2025',
            issuer: 'Ministry of Communications & IT',
            description: 'Recognized for participation in Software & AI track, Phase 2.',
            link: '#'
        },
        {
            image: 'imgs/WhatsApp Image 2026-02-22 at 17.11.51.jpeg',
            badge: 'Attendance',
            title: 'Internet of Things (IoT)',
            issuer: 'Youth Opportunity Team',
            description: 'Certificate of attendance for IoT technologies lecture.',
            link: '#'
        },
        {
            image: 'imgs/WhatsApp Image 2026-03-26 at 13.41.15.jpeg',
            badge: '🏆 First Place',
            title: 'Ramadan Programming Challenge',
            issuer: 'Scicode Academy',
            description: 'Proudly awarded for achieving First Place in the Ramadan Programming Challenge competition.',
            instructor: 'Karem Mahmoud',
            date: 'March 2026'
        },
        {
            image: '',
            badge: '⚡ Learning Path',
            title: 'React.js Development',
            issuer: 'Self-Paced / Advanced Track',
            description: 'Currently mastering React.js, including Hooks, Context API, and State Management to build scalable web applications.',
            date: 'Coming Soon',
            link: '#'
        }
    ];

    const certGrid = document.getElementById('certGrid');
    if (!certGrid) return;

    certGrid.innerHTML = '';

    certificatesData.forEach((cert, index) => {
        const card = document.createElement('div');
        card.className = 'cert-card';
        card.setAttribute('data-aos', 'flip-left');
        card.setAttribute('data-aos-delay', `${index * 50}`);

        // المنطق الخاص بالواجهة الأمامية
        const isComingSoon = cert.title.toLowerCase().includes('react') || cert.date === 'Coming Soon';

        const frontContent = isComingSoon
            ? `<div class="coming-soon-container">
                <div class="glow-circle"></div>
                <div class="coming-soon-content">
                    <i class="fab fa-react spin-icon"></i>
                    <span class="loading-text">Coming Soon</span>
                    <div class="progress-bar"><div class="progress-fill"></div></div>
                </div>
               </div>`
            : `<img src="${cert.image}" alt="${cert.title} Certificate">`;

        let backContent = `
            <span class="cert-badge">${cert.badge}</span>
            <h3>${cert.title}</h3>
            ${cert.issuer ? `<p class="issuer-name"><strong>${cert.issuer}</strong></p>` : ''}
            ${cert.instructor ? `<p class="cert-instructor">Instructor: ${cert.instructor}</p>` : ''}
            <p class="cert-desc">${cert.description}</p>
            ${cert.date ? `<p class="cert-date">${cert.date}</p>` : ''}
            ${cert.signature ? `<p class="cert-signature">${cert.signature}</p>` : ''}
        `;

        card.innerHTML = `
            <div class="cert-inner">
                <div class="cert-front">
                    ${frontContent}
                </div>
                <div class="cert-back">
                    <div class="cert-content-wrapper"> 
                        ${backContent}
                    </div>
                </div>
            </div>
        `;

        certGrid.appendChild(card);
    });
}

// Projects Data
const projectsData = [
    {
        title: 'Food Lover Restaurant',
        description: 'Elegant restaurant landing page with reservation system.',
        image: 'imgs/FoodLover.png',
        tags: ['HTML', 'CSS', 'Responsive'],
        category: 'js',
        link: 'https://daaaahmed24031-debug.github.io/food-lover/',
        github: '#'
    },
    {
        title: 'Furni Interior Design',
        description: 'Modern e-commerce landing page for furniture studio.',
        image: 'imgs/furni.png',
        tags: ['Bootstrap', 'UI/UX', 'Design'],
        category: 'bootstrap',
        link: 'https://daaaahmed24031-debug.github.io/furni-/',
        github: '#'
    },
    {
        title: 'Appexy Dashboard',
        description: 'SaaS landing page with clean dashboard interface.',
        image: 'imgs/Axxpy.png',
        tags: ['JavaScript', 'CSS', 'Dashboard'],
        category: 'Tailwind',
        link: 'https://daaaahmed24031-debug.github.io/Appexy/',
        github: '#'
    },
    {
        title: 'Sci-Code Islamic Portal',
        description: 'Comprehensive portal for Quran, Azkar, and prayer times.',
        image: 'imgs/islamic.png',
        tags: ['HTML', 'JavaScript', 'API'],
        category: 'html',
        link: 'https://daaaahmed24031-debug.github.io/Islamic-Portal/',
        github: '#'
    },
    {
        title: 'RetailHub Store',
        description: 'Modern E-commerce interface with product filtering.',
        image: 'imgs/RetailHub.png',
        tags: ['Bootstrap', 'CSS Grid', 'JavaScript'],
        category: 'tailwind',
        link: 'https://daaaahmed24031-debug.github.io/RetailHub-Store/',
        github: '#'
    },
    {
        title: 'White Smile Dental Clinic',
        description: 'Elegant dental clinic website with appointment booking system and comprehensive service showcase.',
        image: 'imgs/Dental Clinic Website.png',
        tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
        category: 'js',
        link: ' https://daaaahmed24031-debug.github.io/Dental-Clinic/',
        github: '#'
    },
    {
        title: 'Fitness Gym Center',
        description: 'High-energy landing page for fitness centers.',
        image: 'imgs/gem.png',
        tags: ['HTML', 'CSS', 'Marketing'],
        category: 'html',
        link: ' https://daaaahmed24031-debug.github.io/fitnessGem/',
        github: '#' 
    },
    {
        title: 'Dev Personal Identity',
        description: 'Interactive portfolio concept for modern developers.',
        image: 'imgs/firstpro.png',
        tags: ['Modern UI', 'CSS', 'Animation'],
        category: 'html',
        link: 'https://daaaahmed24031-debug.github.io/Dev-Personal-Identity/',
        github: '#'
    }
];

// Initialize Projects
function initProjects() {
    const projectGrid = document.getElementById('projectGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const viewMoreBtn = document.getElementById('viewMoreProjects');

    if (!projectGrid) return;

    let visibleProjects = 6;
    let currentFilter = 'all';

    function renderProjects(filter = 'all', limit = visibleProjects) {
        const filteredProjects = filter === 'all'
            ? projectsData
            : projectsData.filter(p => p.category === filter);

        const projectsToShow = filteredProjects.slice(0, limit);

        projectGrid.innerHTML = '';

        projectsToShow.forEach((project, index) => {
            const card = createProjectCard(project, index);
            projectGrid.appendChild(card);
        });

        if (viewMoreBtn) {
            if (limit >= filteredProjects.length) {
                viewMoreBtn.style.display = 'none';
            } else {
                viewMoreBtn.style.display = 'inline-flex';
            }
        }
    }

    function createProjectCard(project, index) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-category', project.category);
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', `${index * 100}`);

        card.innerHTML = `
            <div class="project-img">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.link}" class="project-link" target="_blank">
                        <i class="fas fa-external-link-alt"></i> Live Demo
                    </a>
                    <a href="${project.github}" class="project-link" target="_blank">
                        <i class="fab fa-github"></i> Code
                    </a>
                </div>
            </div>
        `;

        return card;
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentFilter = btn.getAttribute('data-filter');
            visibleProjects = 6;
            renderProjects(currentFilter);
        });
    });

    viewMoreBtn?.addEventListener('click', () => {
        visibleProjects += 3;
        renderProjects(currentFilter, visibleProjects);
    });

    renderProjects();
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contactForm');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            showNotification('Message sent successfully!', 'success');
            form.reset();
        } catch (error) {
            showNotification('Failed to send message. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Back to Top Button
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Download CV
function initDownloadCV() {
    const downloadBtn = document.getElementById('downloadCV');

    downloadBtn?.addEventListener('click', (e) => {
        e.preventDefault();

        const link = document.createElement('a');
        link.href = 'Doaa_Ahmed_CV.pdf';
        link.download = 'Doaa_Ahmed_CV.pdf';
        link.click();

        showNotification('CV download started!', 'success');
    });
}

// Floating Notification
function showFloatingNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'floating-notification';
    notification.innerHTML = `
        <i class="fas fa-star"></i>
        <span>${message}</span>
    `;

    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--gradient);
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        font-size: 14px;
        z-index: 9999;
        animation: slideInUp 0.3s ease;
        box-shadow: 0 10px 30px rgba(255,77,166,0.3);
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Add keyframe animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100%);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100%);
            opacity: 0;
        }
    }
    
    @keyframes pulseCard {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;
document.head.appendChild(style);