window.isIndex = window.location.pathname.includes("index");

// Show/Hide Sections (Single Page Application [SPA] Functionality)
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.spa-section');
    const navLinks = document.querySelectorAll('.nav-link');

    function adjustScroll(section) {
        // Hide scroll if section fits viewport, show if it overflows
        if (section.scrollHeight > window.innerHeight) {
            document.body.style.overflowY = 'auto';
        } else {
            document.body.style.overflowY = 'hidden';
        }
    }

    function showSectionByHash(hash) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.add('hidden');
        });

        const target = document.querySelector(hash);
        if (target) {
            target.classList.remove('hidden');

            // Reset scroll position and adjust body overflow
            requestAnimationFrame(() => {
                window.scrollTo(0, 0);
                adjustScroll(target);
            });
        }
    }

    // Click Navigation Management
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Highlight active link
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');

            const hash = link.getAttribute('href');
            history.pushState(null, '', hash); // update URL live without reload
            showSectionByHash(hash);
        });
    });

    // Handle back/forth navigation
    window.addEventListener('popstate', () => {
        showSectionByHash(window.location.hash || '#landing-page');
    });

    // Load home page on initial page load
    showSectionByHash(window.location.hash || '#landing-page');
});
