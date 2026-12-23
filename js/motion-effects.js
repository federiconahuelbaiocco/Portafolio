// =============================================================================
// Motion (JS) — Física de Resorte, Sliding Pill & Botones Magnéticos
// =============================================================================
import { animate, inView, stagger } from 'https://cdn.jsdelivr.net/npm/motion@11.18.2/+esm';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function initMotionEffects() {
    if (prefersReduced) return;

    // -------------------------------------------------------------------------
    // 1. Sliding Pill elástica en Filtros de Proyectos
    // -------------------------------------------------------------------------
    const filtersContainer = document.querySelector('.project-filters');
    const filterBtns = filtersContainer ? Array.from(filtersContainer.querySelectorAll('.filter-btn')) : [];

    if (filtersContainer && filterBtns.length) {
        const pill = document.createElement('span');
        pill.className = 'filter-pill-bg';
        pill.setAttribute('aria-hidden', 'true');
        filtersContainer.prepend(pill);
        filtersContainer.classList.add('has-sliding-pill');

        function movePillTo(targetBtn, instant = false) {
            if (!targetBtn) return;
            const left = targetBtn.offsetLeft;
            const top = targetBtn.offsetTop;
            const width = targetBtn.offsetWidth;
            const height = targetBtn.offsetHeight;

            if (instant) {
                pill.style.width = width + 'px';
                pill.style.height = height + 'px';
                pill.style.transform = `translate3d(${left}px, ${top}px, 0)`;
                pill.style.opacity = '1';
            } else {
                animate(
                    pill,
                    {
                        x: left,
                        y: top,
                        width: width + 'px',
                        height: height + 'px',
                        opacity: 1
                    },
                    {
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                        mass: 0.85
                    }
                );
            }
        }

        const initialActive = filtersContainer.querySelector('.filter-btn.active') || filterBtns[0];
        requestAnimationFrame(() => movePillTo(initialActive, true));

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                movePillTo(btn, false);

                // 4. Re-entrada elástica de tarjetas visibles al filtrar
                requestAnimationFrame(() => {
                    const visibleCards = Array.from(
                        document.querySelectorAll('#proyectos .proyectos > .card:not(.card-filtered-out)')
                    );
                    if (!visibleCards.length) return;
                    visibleCards.forEach((c) => {
                        c.classList.remove('card-filter-in');
                        c.style.animation = 'none';
                    });
                    animate(
                        visibleCards,
                        { opacity: [0, 1], y: [22, 0], scale: [0.95, 1] },
                        {
                            delay: stagger(0.055),
                            type: 'spring',
                            stiffness: 310,
                            damping: 24
                        }
                    );
                });
            });
        });

        // Reajustar píldora si cambia el tamaño de pantalla o el idioma
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                movePillTo(filtersContainer.querySelector('.filter-btn.active'), true);
            }, 80);
        });

        const langBtn = document.getElementById('toggle-lang');
        if (langBtn) {
            langBtn.addEventListener('click', () => {
                requestAnimationFrame(() => {
                    movePillTo(filtersContainer.querySelector('.filter-btn.active'), false);
                });
            });
        }
    }

    // -------------------------------------------------------------------------
    // 2. Efecto Magnético (Magnetic Hover) con física de resorte
    // -------------------------------------------------------------------------
    if (isFinePointer) {
        const magneticTargets = [
            ...Array.from(document.querySelectorAll('.btn-portfolio')).map((el) => ({ el, strength: 0.22 })),
            ...Array.from(document.querySelectorAll('.redes-icono')).map((el) => ({ el, strength: 0.32 }))
        ];

        magneticTargets.forEach(({ el, strength }) => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
                const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;

                animate(
                    el,
                    { x: offsetX, y: offsetY },
                    { type: 'spring', stiffness: 350, damping: 20, mass: 0.5 }
                );
            });

            el.addEventListener('mouseleave', () => {
                animate(
                    el,
                    { x: 0, y: 0 },
                    { type: 'spring', stiffness: 280, damping: 16, mass: 0.6 }
                );
            });
        });
    }

    // -------------------------------------------------------------------------
    // 3. Entrada en onda elástica (Spring Grid Stagger) en Aptitudes y Pilares
    // -------------------------------------------------------------------------
    const skillsList = document.querySelector('.conocimientos-list');
    if (skillsList) {
        const techCards = Array.from(skillsList.querySelectorAll('.tech-card'));
        techCards.forEach((c) => {
            c.classList.remove('card-hidden');
            c.style.opacity = '0';
        });

        inView(
            skillsList,
            () => {
                animate(
                    techCards,
                    { opacity: [0, 1], y: [28, 0], scale: [0.9, 1] },
                    {
                        delay: stagger(0.055),
                        type: 'spring',
                        stiffness: 270,
                        damping: 20
                    }
                );
            },
            { amount: 0.15 }
        );
    }

    const pillarsRow = document.querySelector('#informacion .row.g-3');
    if (pillarsRow) {
        const strengthCards = Array.from(pillarsRow.querySelectorAll('.strength-card'));
        strengthCards.forEach((c) => {
            c.classList.remove('reveal', 'reveal-visible');
            c.style.opacity = '0';
        });

        inView(
            pillarsRow,
            () => {
                animate(
                    strengthCards,
                    { opacity: [0, 1], y: [24, 0], scale: [0.96, 1] },
                    {
                        delay: stagger(0.08),
                        type: 'spring',
                        stiffness: 260,
                        damping: 22
                    }
                );
            },
            { amount: 0.15 }
        );
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotionEffects);
} else {
    initMotionEffects();
}
