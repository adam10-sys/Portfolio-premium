/* =============================================
   1. MENU BURGER
============================================= */
const burger = document.querySelector('.menu-burger');
const navBar = document.querySelector('.nav-bar');

burger.addEventListener('click', () => {
    navBar.classList.toggle('active');
});

// Fermer au clic sur un lien
navBar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navBar.classList.remove('active');
    });
});

// Fermer si clic en dehors de la nav
document.addEventListener('click', (e) => {
    if (!navBar.contains(e.target) && !burger.contains(e.target)) {
        navBar.classList.remove('active');
    }
});

/* =============================================
   2. NAVIGATION ACTIVE AU SCROLL
============================================= */
const navLinks = document.querySelectorAll('.nav-links ul a');
const sections = document.querySelectorAll('section[id]');

function activerLienActif() {
    let sectionActuelle = '';

    sections.forEach(section => {
        const offsetTop = section.offsetTop - 120;
        if (window.scrollY >= offsetTop) {
            sectionActuelle = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionActuelle}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', activerLienActif);
activerLienActif(); // exécuter au chargement

/* =============================================
   3. APPARITION DES SECTIONS AU SCROLL (fade-in)
============================================= */
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target); // ne se répète pas
        }
    });
}, {
    threshold: 0.2 // se déclenche dès que 10% est visible
});

fadeElements.forEach(el => fadeObserver.observe(el));

/* =============================================
   4. ANIMATION DES COMPTEURS (section À propos)
============================================= */
const statsSection = document.querySelector('.stat');
const numbers = document.querySelectorAll('.stat-number');
let statsStarted = false;

function animateNumbers() {
    if (statsStarted) return;
    statsStarted = true;

    numbers.forEach(number => {
        const target = parseInt(number.textContent);
        let count = 0;
        const increment = target / 80; // vitesse de l'animation

        const update = () => {
            count += increment;
            if (count < target) {
                number.textContent = Math.floor(count) + '+';
                requestAnimationFrame(update);
            } else {
                number.textContent = target + '+';
            }
        };

        update();
    });
}

if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

/* =============================================
   5. ANIMATION BARRES DE PROGRESSION (section-skill)
============================================= */
const skillSection = document.querySelector('.section-skill');
const skillBars = document.querySelectorAll('.skill-progress');

// Initialiser à 0
skillBars.forEach(bar => {
    bar.style.width = '0%';
});

function animerSkillBars() {
    skillBars.forEach(bar => {
        const target = bar.getAttribute('data-width'); // ex: "95"
        bar.style.width = target + '%';
    });
}

if (skillSection) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animerSkillBars();
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillObserver.observe(skillSection);
}

/* =============================================
   6. ANIMATION BARRES DE LANGUES (section6)
============================================= */
const langSection = document.querySelector('.section6');
const langBars = document.querySelectorAll('.section6 .bar');

// Initialiser à 0
langBars.forEach(bar => {
    bar.style.width = '0%';
});

function animerLangBars() {
    langBars.forEach((bar, index) => {
        const target = bar.getAttribute('data-width'); // ex: "98"
        setTimeout(() => {
            bar.style.width = target + '%';
        }, index * 200); // effet cascade
    });
}

if (langSection) {
    const langObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animerLangBars();
                langObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    langObserver.observe(langSection);
}

/* =============================================
   7. FORMULAIRE DE CONTACT
============================================= */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("Merci pour votre message ! Ecrivez moi sur Whatsapp, c'est plus rapide. 🙏");
            contactForm.querySelectorAll('input, textarea').forEach(field => {
                field.value = '';
            });
        });
    }
}

/* =============================================
   ANIMATION CARDS 1 PAR 1 AU SCROLL
============================================= */

// On sélectionne tous les groupes de cards
const cardGroups = [
    '.projet-container .projet-card',
    '.skill-container .skill-card',
    '.other-skill-contain .other-card',
    '.certif-card-contain .certif-card',
    '.lang-card-contain .lang-card',
];

// On applique le style initial sur chaque card
cardGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.12}s, transform 0.5s ease ${index * 0.12}s`;
        // 0.12s de délai entre chaque card → effet cascade
    });
});

// L'observer qui déclenche l'animation quand le conteneur est visible
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {

            // On cherche les cards à l'intérieur du conteneur visible
            cardGroups.forEach(selector => {
                entry.target.querySelectorAll(selector.split(' ').pop()).forEach(card => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
            });

            cardObserver.unobserve(entry.target); // ne se répète pas
        }
    });
}, {
    threshold: 0.3 // se déclenche dès que 10% du conteneur est visible
});

// On observe les conteneurs parents (pas les cards directement)
const containers = document.querySelectorAll(`
    .projet-container,
    .skill-container,
    .other-skill-contain,
    .certif-card-contain,
    .lang-card-contain
`);

containers.forEach(container => cardObserver.observe(container));