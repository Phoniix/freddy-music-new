// Detect if current page is index
window.isIndex = window.location.pathname.includes("index");

// Function to initialize navigation once elements are loaded
function initializeNavigation() {
    const sections = document.querySelectorAll('.spa-section');
    const navLinks = document.querySelectorAll('.navbar-links a');
    
    console.log("Initializing navigation with", navLinks.length, "links");

    // Adjust scroll based on section height
    function adjustScroll(section) {
        if (section.scrollHeight > window.innerHeight) {
            document.body.style.overflowY = 'auto';
        } else {
            document.body.style.overflowY = 'hidden';
        }
    }

    // Show/Hide sections by hash
    function showSectionByHash(hash) {
        sections.forEach(section => {
            section.classList.add('hidden');
        });

        const target = document.querySelector(hash);
        if (target) {
            target.classList.remove('hidden');
            
            // Reset scroll and adjust overflow
            requestAnimationFrame(() => {
                window.scrollTo(0, 0);
                adjustScroll(target);
            });
        }
    }

    // Update active navigation link based on current hash
    function updateActiveLink() {
        const currentHash = window.location.hash || '#landing-page';
        
        navLinks.forEach(nav => {
            const href = nav.getAttribute('href');
            if (href.endsWith(currentHash)) {
                nav.classList.add('active-page');
                console.log("✅ Active link set:", nav.textContent);
            } else {
                nav.classList.remove('active-page');
            }
        });
    }

    // Click Navigation Management
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Manually update active class
            navLinks.forEach(nav => nav.classList.remove('active-page'));
            link.classList.add('active-page');

            const href = link.getAttribute('href');
            const hash = href.includes('#') ? '#' + href.split('#')[1] : '#landing-page';
            
            history.pushState(null, '', hash);
            showSectionByHash(hash);
        });
    });

    // Handle back/forth navigation
    window.addEventListener('popstate', () => {
        showSectionByHash(window.location.hash || '#landing-page');
        updateActiveLink();
    });

    // Initial load
    showSectionByHash(window.location.hash || '#landing-page');
    updateActiveLink();
    
    console.log("Navigation initialized successfully!");
}

// Polling fallback in case MutationObserver isn’t used
function waitForNavigation() {
    const navLinks = document.querySelectorAll('.navbar-links a');
    if (navLinks.length > 0) {
        initializeNavigation();
    } else {
        console.log("Waiting for navigation to load...");
        setTimeout(waitForNavigation, 100);
    }
}

// Observer method: detects when navbar is injected
function observeForNavigation() {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'childList') {
                const navLinks = document.querySelectorAll('.navbar-links a');
                if (navLinks.length > 0) {
                    console.log("✅ Navigation detected by observer!");
                    observer.disconnect(); // Stop observing
                    initializeNavigation();
                }
            }
        });
    });

    // Observe body for changes (header injection)
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// Start whichever method you prefer:
document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM loaded, starting observer...");
    observeForNavigation();  // Best for injected header
    // waitForNavigation();  // Use instead if not relying on observer
});
