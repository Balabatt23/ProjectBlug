// Function untuk load komponen HTML
async function loadComponent(componentPath, containerId) {
    try {
        const response = await fetch(componentPath);
        const html = await response.text();
        document.getElementById(containerId).innerHTML = html;
    } catch (error) {
        console.error(`Error loading ${componentPath}:`, error);
    }
}

// Load semua komponen saat halaman dimuat
document.addEventListener('DOMContentLoaded', async () => {
    // Load components
    await loadComponent('components/navbar.html', 'navbar-container');
    await loadComponent('components/header.html', 'header-container');
    await loadComponent('components/sejarah.html', 'sejarah-container');
    await loadComponent('components/distribusi.html', 'distro-container');
    await loadComponent('components/kelebihan.html', 'kelebihan-container');
    await loadComponent('components/kekurangan.html', 'kekurangan-container');
    await loadComponent('components/instalasi.html', 'panduan-container');
    await loadComponent('components/perintah.html', 'perintah-container');
    await loadComponent('components/footer.html', 'footer-container');

    // Initialize hamburger menu setelah navbar dimuat
    initHamburgerMenu();

    // Initialize smooth scroll
    initSmoothScroll();

    // Add fade-in animation
    addFadeInAnimation();
});

// Hamburger Menu Toggle
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('#mobile-menu a');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            // Animate hamburger icon
            const icon = document.getElementById('hamburger-icon');
            if (!mobileMenu.classList.contains('hidden')) {
                icon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
            } else {
                icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
            }
        });

        // Close menu when link clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                const icon = document.getElementById('hamburger-icon');
                icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
            });
        });
    }
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add fade-in animation to sections on scroll
function addFadeInAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    setTimeout(() => {
        document.querySelectorAll('section, header').forEach(section => {
            observer.observe(section);
        });
    }, 100);
}

// Copy code to clipboard function
function copyCode(button) {
    const codeBlock = button.parentElement.querySelector('code');
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.textContent;
        button.textContent = '✓ Copied!';
        button.classList.add('bg-green-500');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('bg-green-500');
        }, 2000);
    });
}