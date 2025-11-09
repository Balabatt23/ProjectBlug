const kekuranganHTML = `
<section id="kekurangan" class="py-20 px-4 bg-gradient-to-b from-gray-900/50 to-transparent">
    <div class="container mx-auto max-w-6xl">
        <!-- Section Header -->
        <div class="text-center mb-16">
            <div class="inline-flex items-center space-x-3 mb-4">
                <svg class="w-12 h-12 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
                <h2 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                    Tantangan & Realitas
                </h2>
            </div>
            <p class="text-gray-400 text-lg">Hal-hal yang perlu dipertimbangkan sebelum migrasi ke Linux</p>
        </div>

        <!-- Challenges Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Software Proprietary -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div class="flex items-start space-x-4 mb-4">
                    <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                        <svg class="w-7 h-7" fill="white" viewBox="0 0 24 24">
                            <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm0 4c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm6 12H6v-1.4c0-2 4-3.1 6-3.1s6 1.1 6 3.1V19z"/>
                        </svg>
                    </div>
                </div>
                <h3 class="text-xl font-bold text-orange-400 mb-3">Software Profesional Terbatas</h3>
                <p class="text-gray-300 text-sm leading-relaxed mb-3">
                    Adobe Suite (Photoshop, Premiere), Microsoft Office native, AutoCAD, dan banyak software profesional tidak tersedia di Linux.
                </p>
                <div class="space-y-2">
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-orange-400 mt-0.5">⚠</span>
                        <span>Alternatif: GIMP, Kdenlive, LibreOffice</span>
                    </div>
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-orange-400 mt-0.5">⚠</span>
                        <span>Wine/Proton untuk menjalankan Windows apps</span>
                    </div>
                </div>
            </div>

            <!-- Gaming Support -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div class="flex items-start space-x-4 mb-4">
                    <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
                        <svg class="w-7 h-7" fill="white" viewBox="0 0 24 24">
                            <path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
                        </svg>
                    </div>
                </div>
                <h3 class="text-xl font-bold text-red-400 mb-3">Gaming Masih Berkembang</h3>
                <p class="text-gray-300 text-sm leading-relaxed mb-3">
                    Walaupun Steam Proton meningkatkan dukungan game, AAA titles terbaru dan anti-cheat masih bermasalah.
                </p>
                <div class="space-y-2">
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-red-400 mt-0.5">⚠</span>
                        <span>Native games terbatas dibanding Windows</span>
                    </div>
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-red-400 mt-0.5">⚠</span>
                        <span>Anti-cheat (EAC, BattlEye) sering tidak support</span>
                    </div>
                </div>
            </div>

            <!-- Learning Curve -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div class="flex items-start space-x-4 mb-4">
                    <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                        <svg class="w-7 h-7" fill="white" viewBox="0 0 24 24">
                            <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
                        </svg>
                    </div>
                </div>
                <h3 class="text-xl font-bold text-yellow-400 mb-3">Kurva Belajar Awal</h3>
                <p class="text-gray-300 text-sm leading-relaxed mb-3">
                    Terminal/command line adalah bagian integral. Troubleshooting membutuhkan googling dan membaca dokumentasi.
                </p>
                <div class="space-y-2">
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-yellow-400 mt-0.5">⚠</span>
                        <span>Butuh waktu adaptasi dari GUI ke CLI</span>
                    </div>
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-yellow-400 mt-0.5">⚠</span>
                        <span>Error messages bisa cryptic untuk pemula</span>
                    </div>
                </div>
            </div>

            <!-- Hardware Compatibility -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div class="flex items-start space-x-4 mb-4">
                    <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center">
                        <svg class="w-7 h-7" fill="white" viewBox="0 0 24 24">
                            <path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/>
                        </svg>
                    </div>
                </div>
                <h3 class="text-xl font-bold text-purple-400 mb-3">Driver Hardware Tertentu</h3>
                <p class="text-gray-300 text-sm leading-relaxed mb-3">
                    NVIDIA GPU, printer tertentu, dan peripheral gaming bisa memerlukan konfigurasi manual atau tidak full support.
                </p>
                <div class="space-y-2">
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-purple-400 mt-0.5">⚠</span>
                        <span>NVIDIA proprietary drivers kadang tricky</span>
                    </div>
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-purple-400 mt-0.5">⚠</span>
                        <span>Hardware baru butuh waktu dapat driver</span>
                    </div>
                </div>
            </div>

            <!-- Fragmentasi -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div class="flex items-start space-x-4 mb-4">
                    <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                        <svg class="w-7 h-7" fill="white" viewBox="0 0 24 24">
                            <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
                        </svg>
                    </div>
                </div>
                <h3 class="text-xl font-bold text-cyan-400 mb-3">Fragmentasi Distro</h3>
                <p class="text-gray-300 text-sm leading-relaxed mb-3">
                    Ratusan distro dengan package manager berbeda (apt, dnf, pacman) bisa membingungkan. Tutorial kadang tidak universal.
                </p>
                <div class="space-y-2">
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-cyan-400 mt-0.5">⚠</span>
                        <span>Solusi: Pilih distro populer dengan komunitas besar</span>
                    </div>
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-cyan-400 mt-0.5">⚠</span>
                        <span>Ubuntu/Fedora punya dokumentasi terlengkap</span>
                    </div>
                </div>
            </div>

            <!-- Support Komersial -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div class="flex items-start space-x-4 mb-4">
                    <div class="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
                        <svg class="w-7 h-7" fill="white" viewBox="0 0 24 24">
                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                        </svg>
                    </div>
                </div>
                <h3 class="text-xl font-bold text-pink-400 mb-3">Dukungan Teknis Terbatas</h3>
                <p class="text-gray-300 text-sm leading-relaxed mb-3">
                    Tidak ada customer support 24/7 seperti Windows. Andalkan forum, wiki, dan komunitas untuk troubleshooting.
                </p>
                <div class="space-y-2">
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-pink-400 mt-0.5">⚠</span>
                        <span>Solusi: Community-driven support sangat aktif</span>
                    </div>
                    <div class="flex items-start space-x-2 text-xs text-gray-400">
                        <span class="text-pink-400 mt-0.5">⚠</span>
                        <span>Stack Overflow, Reddit, forum distro</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Balanced Perspective -->
        <div class="mt-12 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border border-orange-500/30 rounded-xl p-6">
            <div class="flex items-start space-x-4">
                <svg class="w-8 h-8 text-orange-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
                <div>
                    <h4 class="text-xl font-bold text-orange-400 mb-2">Perspektif Seimbang</h4>
                    <p class="text-gray-300 leading-relaxed">
                        Tantangan-tantangan ini <span class="text-orange-400 font-semibold">nyata</span>, tetapi bukan berarti Linux tidak layak dicoba. 
                        Untuk <span class="text-emerald-400 font-semibold">development, server, privacy-conscious users, dan pembelajaran</span>, 
                        kelebihan Linux jauh melampaui kekurangannya. Banyak tantangan bisa diatasi dengan dual-boot atau virtual machine saat transisi.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>
`;

document.getElementById('kekurangan-container').innerHTML = kekuranganHTML;