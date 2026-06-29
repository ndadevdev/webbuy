/* =========================================
   LOAD ANIMATION
   ========================================= */
const loaderBar = document.getElementById('loaderBar');

function animateLoader(callback) {
    let width = 0;
    const duration = 1200;
    const start = performance.now();

    function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        loaderBar.style.width = `${progress * 100}%`;

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            callback();
        }
    }
    requestAnimationFrame(step);
}

function animateHero() {
    const heroEls = document.querySelectorAll('.anim-hero');
    const order = ['overline', 'title', 'lede', 'meta', 'dots', 'image'];

    order.forEach((type, i) => {
        let el;
        if (type === 'overline') el = document.getElementById('slideOverline');
        else if (type === 'title') el = document.getElementById('slideTitle');
        else if (type === 'lede') el = document.getElementById('slideLede');
        else if (type === 'meta') el = document.getElementById('heroMeta');
        else if (type === 'dots') el = document.getElementById('heroDots');
        else if (type === 'image') el = document.getElementById('heroImage');

        if (el) {
            setTimeout(() => {
                el.classList.add('loaded', `type-${type}`);
            }, i * 200);
        }
    });

    setTimeout(() => {
        loaderBar.style.opacity = '0';
        loaderBar.style.transition = 'opacity 0.3s';
    }, order.length * 200 + 300);
}

animateLoader(animateHero);

/* =========================================
   SLIDER (starts after load animation)
   ========================================= */
const slidesData = [
    { overline: 'Bold Flavors', title: 'Fire & Smoke', lede: 'We do not do subtle. Every plate is a statement — wood-fired, spice-rubbed, and finished with something that bites back. This is cooking that refuses to be ignored.' },
    { overline: 'Ocean Fresh', title: 'Sea & Char', lede: 'From the grill to your plate — coast-to-table catch kissed by open flame, finished with citrus and sea salt. The ocean, but make it bold.' },
    { overline: 'Earthy Roots', title: 'Ash & Soil', lede: 'Vegetables are not a side dish here. Charred, roasted, and celebrated — every bite proves that the best things come from the ground.' }
];

let currentSlide = 0;
let slideInterval;

const slideOverline = document.getElementById('slideOverline');
const slideTitle = document.getElementById('slideTitle');
const slideLede = document.getElementById('slideLede');
const slider = document.getElementById('heroSlider');
const dots = document.querySelectorAll('.dot');

function goToSlide(index) {
    const slideEls = slider.querySelectorAll('.hero-slide');
    slideEls.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));

    slideOverline.textContent = slidesData[index].overline;
    slideTitle.textContent = slidesData[index].title;
    slideLede.textContent = slidesData[index].lede;
    currentSlide = index;
}

function nextSlide() {
    goToSlide((currentSlide + 1) % slidesData.length);
}

function startSlider() {
    slideInterval = setInterval(nextSlide, 4000);
}

function stopSlider() {
    clearInterval(slideInterval);
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        stopSlider();
        goToSlide(parseInt(dot.getAttribute('data-slide')));
        startSlider();
    });
});

setTimeout(() => {
    goToSlide(0);
    startSlider();
}, 2800);



/* =========================================
   MENU FILTER
   ========================================= */
const chips = document.querySelectorAll('.chip-group .chip');
const items = document.querySelectorAll('.list-item');

chips.forEach(chip => {
    chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('chip-selected'));
        chip.classList.add('chip-selected');
        const filter = chip.getAttribute('data-filter');
        items.forEach(item => {
            item.style.display = filter === 'all' || item.getAttribute('data-category') === filter ? 'flex' : 'none';
        });
    });
});

/* =========================================
   NAV
   ========================================= */
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

/* =========================================
    CARD ORDER FEEDBACK
    ========================================= */
const cardActions = document.querySelectorAll('.card-action');
cardActions.forEach(action => {
    action.addEventListener('click', function() {
        const text = this.textContent;
        this.textContent = 'Added ✓';
        this.style.color = '#16A34A';
        setTimeout(() => {
            this.textContent = text;
            this.style.color = '';
        }, 1200);
    });
});

/* =========================================
    SMOOTH SCROLLING & ACTIVE STATE MANAGEMENT
    ========================================= */
// Smooth scrolling for navbar links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Remove active class from all links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Smooth scroll to target
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active state management based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id], .story[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollPosition >= sectionTop - 100 && scrollPosition < sectionTop + sectionHeight - 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.includes(currentSection)) {
            link.classList.add('active');
        }
    });
    
    // Special case for hero section when at top of page
    if (window.pageYOffset === 0) {
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector('.nav-link[href="#hero"]').classList.add('active');
    }
}

// Listen for scroll events
window.addEventListener('scroll', updateActiveNavLink);
// Also run on load to set initial state
window.addEventListener('load', updateActiveNavLink);
    
    
    
    
    
    
    
    
    



