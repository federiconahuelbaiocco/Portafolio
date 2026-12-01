
document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.getElementById('menu-toggle');
    const navList = document.getElementById('nav-list');
    const body = document.body;
    const header = document.querySelector('header');

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    function smoothScrollTo(targetY, duration = 800) {
        const startY = window.scrollY;
        const diff = Math.max(0, targetY) - startY;
        if (Math.abs(diff) < 1) return;
        const startTime = performance.now();
        function step(now) {
            const elapsed = now - startTime;
            const t = Math.min(1, elapsed / duration);
            const eased = easeInOutCubic(t);
            window.scrollTo(0, startY + diff * eased);
            if (t < 1) {
                requestAnimationFrame(step);
            }
        }
        requestAnimationFrame(step);
    }

    if (menuBtn && navList) {
        menuBtn.addEventListener('click', function () {
            navList.classList.toggle('activo');
            body.classList.toggle('menu-abierto', navList.classList.contains('activo'));
        });

        navList.querySelectorAll('a[href^="#"]').forEach(function (link) {
            link.addEventListener('click', function (e) {
                const hash = this.getAttribute('href');
                const target = document.querySelector(hash);
                if (!target) return;
                e.preventDefault();

                navList.classList.remove('activo');
                body.classList.remove('menu-abierto');

                const headerHeight = header ? header.getBoundingClientRect().height : 0;
                const targetY = Math.round(target.getBoundingClientRect().top + window.pageYOffset - (headerHeight + 8));

                // header stays always visible
                smoothScrollTo(targetY, 900);
            });
        });
    }

    window.addEventListener('resize', function () {
        if (window.innerWidth <= 700) {
            menuBtn.style.display = 'flex';
        } else {
            menuBtn.style.display = '';
        }
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const bienvenidaTexto = document.getElementById('bienvenida-animada-texto');
    if (bienvenidaTexto) {
        let typeTimer = null;
        function escribir(texto) {
            if (typeTimer) clearTimeout(typeTimer);
            bienvenidaTexto.textContent = '';
            let i = 0;
            function step() {
                if (i <= texto.length) {
                    bienvenidaTexto.textContent = texto.slice(0, i);
                    i++;
                    typeTimer = setTimeout(step, 60);
                }
            }
            step();
        }
        window.typewriterUpdate = escribir;
        const currentLang = localStorage.getItem('portfolio_lang_v1') || 'es';
        const initialText = (currentLang === 'en') ? 'Welcome to my portfolio!' : '¡Bienvenido a mi portafolio!';
        escribir(initialText);
    }
});

function setDarkMode(active) {
    if (active) {
        document.body.classList.add('dark-mode');
        document.getElementById('icono-modo').textContent = '🌙';
    } else {
        document.body.classList.remove('dark-mode');
        document.getElementById('icono-modo').textContent = '☀️';
    }
}
function guardarPreferencia(modoOscuro) {
    localStorage.setItem('theme_pref_v2', modoOscuro ? '1' : '0');
}
function obtenerPreferencia() {
    return localStorage.getItem('theme_pref_v2') === '0' ? false : true;
}
document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('toggle-dark');
    if (!btn) return;
    let modoOscuro = obtenerPreferencia();
    setDarkMode(modoOscuro);
    btn.addEventListener('click', function () {
        modoOscuro = !document.body.classList.contains('dark-mode');
        setDarkMode(modoOscuro);
        guardarPreferencia(modoOscuro);
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('header');
    const navList = document.getElementById('nav-list');
    let prevY = window.scrollY;
    let ticking = false;
    function onScroll() {
        const currentY = window.scrollY;

        if (header) {
            if (currentY > 0) {
                header.classList.add('header-shadow');
            } else {
                header.classList.remove('header-shadow');
            }
        }
        ticking = false;
    }
    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });

    onScroll();


    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-list a');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                navLinks.forEach(link => link.classList.remove('active'));


                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-list a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });


    const btnBackToTop = document.getElementById('btn-back-to-top');

    if (btnBackToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                btnBackToTop.classList.add('show');
            } else {
                btnBackToTop.classList.remove('show');
            }
        });

        btnBackToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    const staggerContainers = document.querySelectorAll('.proyectos');

    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll('.card, .tech-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('card-visible');
                    }, index * 150);
                });
                staggerObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -100px 0px' });

    staggerContainers.forEach(container => {

        const cards = container.querySelectorAll('.card, .tech-card');
        cards.forEach(card => card.classList.add('card-hidden'));


        staggerObserver.observe(container);
    });
});


document.addEventListener('DOMContentLoaded', function () {
    const btnDownload = document.getElementById('btn-download-cv');
    const toastEl = document.getElementById('cv-toast');

    if (btnDownload && toastEl) {

        const toast = new bootstrap.Toast(toastEl, { delay: 3000 });

        btnDownload.addEventListener('click', function () {
            toast.show();
        });
    }
});

const STATS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyKFIdli6qiVJ8N2PiMmzehb3WWDKDEWz0vThc1LzJBd820l3Zmox_N9e2yzpFzIIMh/exec';
const STATS_NAMESPACE = 'federico-baiocco-portfolio';
const STATS_KEYS = {
    visits: 'page-views',
    downloads: 'cv-downloads'
};
const STATS_SESSION_KEY = 'stats_counted_visit_v1';

function statsIsConfigured() {
    return STATS_ENDPOINT && !STATS_ENDPOINT.includes('REPLACE_ME');
}

function statsUrl(action, key) {
    const url = new URL(STATS_ENDPOINT);
    url.searchParams.set('action', action);
    url.searchParams.set('key', key);
    url.searchParams.set('ns', STATS_NAMESPACE);
    return url.toString();
}

async function statsRequest(action, key) {
    if (!statsIsConfigured()) return null;
    try {
        const response = await fetch(statsUrl(action, key), {
            cache: 'no-store',
            keepalive: true
        });
        if (!response.ok) return null;
        const data = await response.json();
        const value = Number(data.value);
        return Number.isFinite(value) ? value : null;
    } catch (error) {
        return null;
    }
}

async function statsHit(key) {
    return statsRequest('hit', key);
}

async function statsGet(key) {
    return statsRequest('get', key);
}

function statsSetText(element, value) {
    if (!element) return;
    if (value === null || value === undefined || Number.isNaN(value)) {
        element.textContent = 'n/a';
        return;
    }
    element.textContent = String(value);
}

document.addEventListener('DOMContentLoaded', function () {
    const statsPanel = document.getElementById('stats-panel');
    const statsVisits = document.getElementById('stats-visits');
    const statsDownloads = document.getElementById('stats-downloads');
    const statsClose = document.getElementById('stats-close');
    const btnDownload = document.getElementById('btn-download-cv');

    async function refreshCounts() {
        const [visits, downloads] = await Promise.all([
            statsGet(STATS_KEYS.visits),
            statsGet(STATS_KEYS.downloads)
        ]);
        statsSetText(statsVisits, visits);
        statsSetText(statsDownloads, downloads);
    }

    async function initCounts() {
        const counted = sessionStorage.getItem(STATS_SESSION_KEY);
        if (!counted) {
            sessionStorage.setItem(STATS_SESSION_KEY, '1');
            const visits = await statsHit(STATS_KEYS.visits);
            statsSetText(statsVisits, visits);
        } else {
            const visits = await statsGet(STATS_KEYS.visits);
            statsSetText(statsVisits, visits);
        }

        const downloads = await statsGet(STATS_KEYS.downloads);
        statsSetText(statsDownloads, downloads);
    }

    function setPanelVisible(visible) {
        if (!statsPanel) return;
        statsPanel.classList.toggle('stats-panel--visible', visible);
        statsPanel.setAttribute('aria-hidden', visible ? 'false' : 'true');
        if (visible) {
            refreshCounts();
        }
    }

    function togglePanel() {
        if (!statsPanel) return;
        setPanelVisible(!statsPanel.classList.contains('stats-panel--visible'));
    }

    function shouldShowFromHash() {
        return window.location.hash === '#stats';
    }

    if (statsPanel) {
        if (shouldShowFromHash()) {
            setPanelVisible(true);
        }

        document.addEventListener('keydown', function (event) {
            if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'l') {
                togglePanel();
            }
        });

        if (statsClose) {
            statsClose.addEventListener('click', function () {
                setPanelVisible(false);
            });
        }

        window.addEventListener('hashchange', function () {
            if (shouldShowFromHash()) {
                setPanelVisible(true);
            }
        });
    }

    initCounts();

    if (btnDownload) {
        btnDownload.addEventListener('click', function () {
            statsHit(STATS_KEYS.downloads).then(function (downloads) {
                statsSetText(statsDownloads, downloads);
            });
        });
    }
});

// -----------------------------------------------------------------------------
// Filtro Interactivo de Proyectos
// -----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('#proyectos .proyectos > .card');

    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const filter = this.getAttribute('data-filter');

            filterBtns.forEach(function (b) {
                b.classList.remove('active');
            });
            this.classList.add('active');

            let visibleIdx = 0;
            projectCards.forEach(function (card) {
                const category = card.getAttribute('data-category') || '';
                const categories = category.split(/\s+/);
                if (filter === 'all' || categories.includes(filter) || (filter === 'saas' && (categories.includes('saas') || categories.includes('web')))) {
                    card.classList.remove('card-filtered-out', 'card-filter-in', 'card-hidden');
                    card.classList.add('card-visible');
                    card.style.animationDelay = '';
                    void card.offsetWidth;
                    card.style.animationDelay = Math.min(visibleIdx * 60, 360) + 'ms';
                    card.classList.add('card-filter-in');
                    visibleIdx++;
                } else {
                    card.classList.remove('card-filter-in');
                    card.classList.add('card-filtered-out');
                }
            });
        });
    });
});

// -----------------------------------------------------------------------------
// Botón "Copiar Email" al portapapeles
// -----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    const copyBtn = document.getElementById('btn-copy-email');
    const copyText = document.getElementById('copy-email-text');
    const emailToCopy = 'federicobaiocco.nahuel@gmail.com';

    if (!copyBtn || !copyText) return;

    copyBtn.addEventListener('click', async function () {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(emailToCopy);
            } else {
                const textarea = document.createElement('textarea');
                textarea.value = emailToCopy;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
            }
            copyBtn.classList.add('copied');
            copyText.textContent = '¡Copiado!';
            setTimeout(function () {
                copyBtn.classList.remove('copied');
                copyText.textContent = 'Copiar';
            }, 2500);
        } catch (err) {
            console.error('Error al copiar correo: ', err);
        }
    });
});

// -----------------------------------------------------------------------------
// Efecto Spotlight (mouse) + Tilt 3D sutil en Tarjetas
// -----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReduced || !isFinePointer) return;

    const interactiveCards = document.querySelectorAll('.card, .strength-card, .tech-card');

    interactiveCards.forEach(function (card) {
        const isSmallCard = card.classList.contains('tech-card');
        const maxTilt = isSmallCard ? 5 : 3;

        card.addEventListener('mousemove', function (e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', x + 'px');
            card.style.setProperty('--mouse-y', y + 'px');

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -maxTilt;
            const rotateY = ((x - centerX) / centerX) * maxTilt;
            const lift = isSmallCard ? -6 : -5;

            card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(${lift}px)`;
        });

        card.addEventListener('mouseleave', function () {
            card.style.transform = '';
        });
    });
});

// -----------------------------------------------------------------------------
// Scroll Reveal Progresivo por Sección y Elemento
// -----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const revealSections = document.querySelectorAll('#informacion, #conocimientos, #proyectos, #contacto');
    const revealItems = document.querySelectorAll('.strength-card, .tech-badges, .copy-email-wrapper');

    revealSections.forEach(function (sec) {
        sec.classList.remove('fade-in');
        sec.classList.add('reveal');
    });

    revealItems.forEach(function (item, idx) {
        item.classList.add('reveal');
        item.style.transitionDelay = ((idx % 4) * 70) + 'ms';
    });

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    revealSections.forEach(function (sec) { revealObserver.observe(sec); });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
});
