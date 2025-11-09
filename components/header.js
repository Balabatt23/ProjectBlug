const headerHTML = `
<header id="hero" class="min-h-screen flex items-center justify-center pt-20 px-4">
    <div class="container mx-auto">
        <div class="grid md:grid-cols-2 gap-12 items-center">
            <!-- Text Content -->
            <div class="space-y-6 animate-fade-in">
                <div class="inline-block">
                    <span class="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-full text-sm border border-emerald-500/30">
                        > Open Source Power
                    </span>
                </div>
                <h1 class="text-5xl md:text-7xl font-bold leading-tight">
                    <span class="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        Linux
                    </span>
                    <br/>
                    <span class="text-gray-100">Sistem Operasi</span>
                    <br/>
                    <span class="text-gray-100">Masa Depan</span>
                </h1>
                <p class="text-xl text-gray-400 leading-relaxed">
                    Kernel sistem operasi open-source yang powerful, fleksibel, dan gratis. 
                    Digunakan dari server hingga supercomputer, dari smartphone hingga IoT devices.
                </p>
                <div class="flex flex-wrap gap-4">
                    <a href="#distribusi" class="group px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg font-semibold hover:shadow-xl hover:shadow-emerald-500/50 transition-all duration-300 transform hover:scale-105">
                        Jelajahi Sekarang
                        <span class="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                    <a href="#sejarah" class="px-8 py-4 bg-gray-800/50 border border-gray-700 rounded-lg font-semibold hover:bg-gray-800 hover:border-emerald-500/50 transition-all duration-300">
                        Pelajari Lebih Lanjut
                    </a>
                </div>
                <div class="flex items-center space-x-8 pt-4">
                    <div class="flex items-center space-x-2">
                        <svg class="w-6 h-6 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                        </svg>
                        <span class="text-gray-400">100% Gratis</span>
                    </div>
                    <div class="flex items-center space-x-2">
                        <svg class="w-6 h-6 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                        </svg>
                        <span class="text-gray-400">Open Source</span>
                    </div>
                    <div class="flex items-center space-x-2">
                        <svg class="w-6 h-6 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                        </svg>
                        <span class="text-gray-400">Aman & Stabil</span>
                    </div>
                </div>
            </div>
            
            <!-- Illustration -->
            <div class="relative">
                <div class="relative z-10">
                    <svg class="w-full h-auto animate-float" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <!-- Terminal Window -->
                        <rect x="50" y="80" width="400" height="300" rx="10" fill="#1a1f3a" stroke="#10b981" stroke-width="2"/>
                        <rect x="50" y="80" width="400" height="30" rx="10" fill="#0a0e27"/>
                        <circle cx="70" cy="95" r="5" fill="#ef4444"/>
                        <circle cx="90" cy="95" r="5" fill="#f59e0b"/>
                        <circle cx="110" cy="95" r="5" fill="#10b981"/>
                        
                        <!-- Terminal Text -->
                        <text x="70" y="140" font-family="monospace" font-size="14" fill="#10b981">$ whoami</text>
                        <text x="70" y="165" font-family="monospace" font-size="14" fill="#a3a3a3">linux-user</text>
                        <text x="70" y="195" font-family="monospace" font-size="14" fill="#10b981">$ uname -a</text>
                        <text x="70" y="220" font-family="monospace" font-size="14" fill="#a3a3a3">Linux 6.5.0</text>
                        <text x="70" y="250" font-family="monospace" font-size="14" fill="#10b981">$ echo "Hello World"</text>
                        <text x="70" y="275" font-family="monospace" font-size="14" fill="#a3a3a3">Hello World</text>
                        <text x="70" y="305" font-family="monospace" font-size="14" fill="#10b981">$ _</text>
                        <rect x="95" y="292" width="10" height="18" fill="#10b981" class="animate-pulse"/>
                        
                        <!-- Penguin (Tux) Simplified -->
                        <ellipse cx="380" cy="280" rx="35" ry="45" fill="#1e293b"/>
                        <ellipse cx="370" cy="270" rx="4" ry="6" fill="#fff"/>
                        <ellipse cx="390" cy="270" rx="4" ry="6" fill="#fff"/>
                        <path d="M 370 285 Q 380 290 390 285" stroke="#f59e0b" stroke-width="2" fill="none"/>
                        <ellipse cx="360" cy="310" rx="8" ry="12" fill="#f59e0b"/>
                        <ellipse cx="400" cy="310" rx="8" ry="12" fill="#f59e0b"/>
                    </svg>
                </div>
                <!-- Glow Effect -->
                <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-3xl -z-10"></div>
            </div>
        </div>
    </div>
</header>

<style>
    @keyframes fade-in {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
    }
    .animate-fade-in {
        animation: fade-in 1s ease-out;
    }
    .animate-float {
        animation: float 6s ease-in-out infinite;
    }
</style>
`;

document.getElementById('header-container').innerHTML = headerHTML;