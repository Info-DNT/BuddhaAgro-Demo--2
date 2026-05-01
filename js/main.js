/* BuddhaAgro Main JS */

// 1. Tailwind Configuration
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "surface-container": "#f7edda",
                "on-error": "#ffffff",
                "on-secondary-container": "#643900",
                "tertiary-fixed-dim": "#cac6c0",
                "surface-container-highest": "#ece1cf",
                "surface-container-high": "#f1e7d4",
                "surface": "#fff8f1",
                "on-primary-fixed": "#00201a",
                "inverse-on-surface": "#faf0dd",
                "error": "#ba1a1a",
                "primary-fixed-dim": "#94d3c1",
                "on-surface": "#201b10",
                "inverse-surface": "#353023",
                "on-primary-fixed-variant": "#065043",
                "surface-bright": "#fff8f1",
                "surface-dim": "#e3d9c7",
                "secondary-container": "#fe9901",
                "on-secondary-fixed-variant": "#693c00",
                "tertiary-container": "#45433f",
                "outline-variant": "#bfc9c4",
                "inverse-primary": "#94d3c1",
                "on-primary-container": "#7ebdac",
                "on-primary": "#ffffff",
                "primary-container": "#004d40",
                "on-tertiary-fixed-variant": "#494642",
                "on-secondary": "#ffffff",
                "secondary-fixed-dim": "#ffb86e",
                "primary": "#00342b",
                "on-surface-variant": "#3f4945",
                "surface-container-low": "#fdf2df",
                "on-background": "#201b10",
                "on-tertiary": "#ffffff",
                "background": "#fff8f1",
                "secondary-fixed": "#ffdcbd",
                "primary-fixed": "#afefdd",
                "on-tertiary-container": "#b4b0aa",
                "surface-variant": "#ece1cf",
                "on-error-container": "#93000a",
                "surface-container-lowest": "#ffffff",
                "error-container": "#ffdad6",
                "on-tertiary-fixed": "#1d1b18",
                "secondary": "#8a5100",
                "surface-tint": "#29695b",
                "outline": "#707975",
                "on-secondary-fixed": "#2c1600",
                "tertiary-fixed": "#e7e2dc",
                "tertiary": "#2f2d29"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            "spacing": {
                "base": "8px",
                "xs": "4px",
                "gutter": "24px",
                "lg": "48px",
                "md": "24px",
                "margin": "32px",
                "sm": "12px",
                "xl": "80px"
            },
            "fontFamily": {
                "headline-md": ["Work Sans"],
                "headline-lg": ["Work Sans"],
                "body-lg": ["Inter"],
                "body-md": ["Inter"],
                "headline-xl": ["Work Sans"],
                "label-lg": ["Inter"],
                "label-md": ["Inter"]
            },
            "fontSize": {
                "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                "headline-xl": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "label-lg": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                "label-md": ["12px", { "lineHeight": "16px", "fontWeight": "500" }]
            }
        },
    },
};

// 2. Navigation Logic
document.addEventListener('DOMContentLoaded', () => {
    // Active Link Highlighting
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('text-teal-700', 'border-b-2', 'border-teal-700', 'font-bold');
            link.classList.remove('text-slate-600');
        } else {
            link.classList.remove('text-teal-700', 'border-b-2', 'border-teal-700', 'font-bold');
            link.classList.add('text-slate-600');
        }
    });

    // Mobile Menu Toggle (To be implemented with drawer)
    console.log('BuddhaAgro JS Initialized');
    
    // Scroll Reveal Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));
});
