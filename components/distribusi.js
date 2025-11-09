const distribusiHTML = `
<section id="distribusi" class="py-20 px-4 bg-gradient-to-b from-transparent to-gray-900/50">
    <div class="container mx-auto max-w-6xl">
        <!-- Section Header -->
        <div class="text-center mb-16">
            <div class="inline-flex items-center space-x-3 mb-4">
                <svg class="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                </svg>
                <h2 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Distribusi Populer
                </h2>
            </div>
            <p class="text-gray-400 text-lg">Pilih distro yang sesuai dengan kebutuhan dan level keahlian Anda</p>
        </div>

        <!-- Distro Cards Grid -->
        <div class="grid md:grid-cols-2 gap-8">
            <!-- Ubuntu -->
            <div class="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 hover:-translate-y-2">
                <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-transparent rounded-bl-full blur-2xl"></div>
                <div class="relative">
                    <!-- Icon -->
                    <div class="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-12 h-12" fill="white" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10"/>
                            <circle cx="12" cy="12" r="3" fill="#dd4814"/>
                            <circle cx="12" cy="5" r="2" fill="#dd4814"/>
                            <circle cx="19" cy="12" r="2" fill="#dd4814"/>
                            <circle cx="12" cy="19" r="2" fill="#dd4814"/>
                            <circle cx="5" cy="12" r="2" fill="#dd4814"/>
                        </svg>
                    </div>
                    
                    <h3 class="text-3xl font-bold text-orange-400 mb-3">Ubuntu</h3>
                    <p class="text-gray-400 mb-4 leading-relaxed">
                        Distro paling populer untuk pemula. User-friendly dengan komunitas besar dan dukungan commercial dari Canonical. 
                        Tersedia dalam berbagai edisi: Desktop, Server, dan IoT.
                    </p>
                    
                    <div class="space-y-3 mb-6">
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">Mudah dipelajari & digunakan</span>
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">Software Center yang lengkap</span>
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">LTS Support hingga 5 tahun</span>
                        </div>
                    </div>
                    
                    <div class="flex items-center justify-between">
                        <span class="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm font-semibold">Pemula</span>
                        <span class="text-gray-500 text-sm">Based on: Debian</span>
                    </div>
                </div>
            </div>

            <!-- Fedora -->
            <div class="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-2">
                <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent rounded-bl-full blur-2xl"></div>
                <div class="relative">
                    <!-- Icon -->
                    <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-12 h-12" fill="white" viewBox="0 0 24 24">
                            <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.5L19.5 8 12 11.5 4.5 8 12 4.5zm-8 11.3V9.2l8 4v8.6l-8-4zm10 4V13.2l8-4v8.6l-8 4z"/>
                        </svg>
                    </div>
                    
                    <h3 class="text-3xl font-bold text-blue-400 mb-3">Fedora</h3>
                    <p class="text-gray-400 mb-4 leading-relaxed">
                        Sponsored oleh Red Hat, Fedora menawarkan teknologi cutting-edge dan fitur terbaru. 
                        Ideal untuk developer dan enthusiast yang ingin teknologi modern.
                    </p>
                    
                    <div class="space-y-3 mb-6">
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">Software & kernel terbaru</span>
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">Fokus pada open source murni</span>
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">Excellent untuk development</span>
                        </div>
                    </div>
                    
                    <div class="flex items-center justify-between">
                        <span class="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">Menengah</span>
                        <span class="text-gray-500 text-sm">Based on: Red Hat</span>
                    </div>
                </div>
            </div>

            <!-- Debian -->
            <div class="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300 hover:-translate-y-2">
                <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-500/20 to-transparent rounded-bl-full blur-2xl"></div>
                <div class="relative">
                    <!-- Icon -->
                    <div class="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-12 h-12" fill="white" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3-13h-2v6h-4v2h6V7z"/>
                        </svg>
                    </div>
                    
                    <h3 class="text-3xl font-bold text-red-400 mb-3">Debian</h3>
                    <p class="text-gray-400 mb-4 leading-relaxed">
                        "The Universal Operating System" - distro veteran yang sangat stabil. 
                        Menjadi fondasi untuk Ubuntu dan ratusan distro lainnya. Ideal untuk server production.
                    </p>
                    
                    <div class="space-y-3 mb-6">
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">Stabilitas & keandalan luar biasa</span>
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">Repository software terbesar</span>
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">100% community-driven</span>
                        </div>
                    </div>
                    
                    <div class="flex items-center justify-between">
                        <span class="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-semibold">Menengah</span>
                        <span class="text-gray-500 text-sm">Independent</span>
                    </div>
                </div>
            </div>

            <!-- Arch Linux -->
            <div class="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2">
                <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-bl-full blur-2xl"></div>
                <div class="relative">
                    <!-- Icon -->
                    <div class="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-12 h-12" fill="white" viewBox="0 0 24 24">
                            <path d="M12 2L3 22h18L12 2zm0 4l6 14H6l6-14z"/>
                        </svg>
                    </div>
                    
                    <h3 class="text-3xl font-bold text-cyan-400 mb-3">Arch Linux</h3>
                    <p class="text-gray-400 mb-4 leading-relaxed">
                        Distro minimalis untuk advanced users. Filosofi "Keep It Simple, Stupid" (KISS). 
                        Anda membangun sistem dari nol sesuai kebutuhan. Rolling release dengan dokumentasi (Wiki) terbaik.
                    </p>
                    
                    <div class="space-y-3 mb-6">
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">Kontrol penuh atas sistem</span>
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">AUR - Repository terbesar</span>
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <span class="text-emerald-400">✓</span>
                            <span class="text-gray-300">Rolling release always updated</span>
                        </div>
                    </div>
                    
                    <div class="flex items-center justify-between">
                        <span class="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-semibold">Advanced</span>
                        <span class="text-gray-500 text-sm">Independent</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Info Box -->
        <div class="mt-12 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 rounded-xl p-6">
            <div class="flex items-start space-x-4">
                <svg class="w-8 h-8 text-emerald-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <div>
                    <h4 class="text-xl font-bold text-emerald-400 mb-2">Tips Memilih Distribusi</h4>
                    <p class="text-gray-300 leading-relaxed">
                        Pemula sebaiknya mulai dengan <span class="text-orange-400 font-semibold">Ubuntu</span> atau <span class="text-blue-400 font-semibold">Fedora</span>. 
                        Setelah familiar, Anda bisa mencoba <span class="text-red-400 font-semibold">Debian</span> untuk server atau 
                        <span class="text-cyan-400 font-semibold">Arch Linux</span> untuk pengalaman customization maksimal. 
                        Semua distro bisa diuji menggunakan Live USB tanpa instalasi!
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>
`;

document.getElementById('distribusi-container').innerHTML = distribusiHTML;