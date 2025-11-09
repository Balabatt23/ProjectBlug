const navbarHTML = `
<nav class="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-emerald-500/20 shadow-lg">
    <div class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
            <!-- Logo -->
            <div class="flex items-center space-x-3">
                <svg class="w-10 h-10 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                </svg>
                <span class="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Linux.id
                </span>
            </div>
            
            <!-- Desktop Menu -->
            <div class="hidden md:flex space-x-1">
                <a href="#hero" class="nav-link px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Beranda</a>
                <a href="#sejarah" class="nav-link px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Sejarah</a>
                <a href="#distribusi" class="nav-link px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Distribusi</a>
                <a href="#kelebihan" class="nav-link px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Kelebihan</a>
                <a href="#instalasi" class="nav-link px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Instalasi</a>
                <a href="#perintah" class="nav-link px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Terminal</a>
            </div>
            
            <!-- Mobile Menu Button -->
            <button id="mobile-menu-btn" class="md:hidden text-emerald-400 hover:text-emerald-300 focus:outline-none">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
            </button>
        </div>
        
        <!-- Mobile Menu -->
        <div id="mobile-menu" class="hidden md:hidden mt-4 space-y-2 pb-4">
            <a href="#hero" class="block px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Beranda</a>
            <a href="#sejarah" class="block px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Sejarah</a>
            <a href="#distribusi" class="block px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Distribusi</a>
            <a href="#kelebihan" class="block px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Kelebihan</a>
            <a href="#instalasi" class="block px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Instalasi</a>
            <a href="#perintah" class="block px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-all duration-300">Terminal</a>
        </div>
    </div>
</nav>
`;

document.getElementById('navbar-container').innerHTML = navbarHTML;

// Mobile menu toggle
document.getElementById('mobile-menu-btn').addEventListener('click', function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
});

// Close mobile menu when clicking a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.add('hidden');
    });
});