const kelebihanHTML = `
<section id="kelebihan" class="py-20 px-4">
    <div class="container mx-auto max-w-6xl">
        <!-- Section Header -->
        <div class="text-center mb-16">
            <div class="inline-flex items-center space-x-3 mb-4">
                <svg class="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <h2 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Kekuatan Linux
                </h2>
            </div>
            <p class="text-gray-400 text-lg">Mengapa jutaan developer dan perusahaan memilih Linux</p>
        </div>

        <!-- Strengths Grid -->
        <div class="grid md:grid-cols-2 gap-6">
            <!-- Keamanan -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/20 transition-all duration-300">
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-8 h-8" fill="white" viewBox="0 0 24 24">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
                        </svg>
                    </div>
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold text-emerald-400 mb-3">Keamanan Tingkat Enterprise</h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Model permission yang ketat, SELinux, AppArmor, dan sistem update transparan membuat Linux sangat sulit diretas. 
                            Virus dan malware hampir tidak ada karena arsitektur yang aman by design.
                        </p>
                        <div class="space-y-2">
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-emerald-400">→</span>
                                <span>User privileges terpisah ketat</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-emerald-400">→</span>
                                <span>Open source = audit oleh ribuan developer</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-emerald-400">→</span>
                                <span>Security patch cepat dirilis</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Gratis & Open Source -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300">
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-8 h-8" fill="white" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                    </div>
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold text-cyan-400 mb-3">100% Gratis & Bebas</h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Tidak ada biaya lisensi, tidak ada subscription, tidak ada aktivasi. 
                            Anda bisa menginstall di unlimited devices, memodifikasi, dan mendistribusikan ulang tanpa batasan legal.
                        </p>
                        <div class="space-y-2">
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-cyan-400">→</span>
                                <span>No activation key, no tracking</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-cyan-400">→</span>
                                <span>Source code tersedia untuk dipelajari</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-cyan-400">→</span>
                                <span>Komunitas global yang massive</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Kustomisasi -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300">
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-8 h-8" fill="white" viewBox="0 0 24 24">
                            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                        </svg>
                    </div>
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold text-purple-400 mb-3">Kustomisasi Tanpa Batas</h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Ubah setiap aspek sistem: desktop environment, window manager, tema, kernel, bahkan source code. 
                            Dari tampilan minimalis terminal-only hingga desktop super fancy - semuanya bisa.
                        </p>
                        <div class="space-y-2">
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-purple-400">→</span>
                                <span>10+ Desktop Environment (GNOME, KDE, XFCE)</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-purple-400">→</span>
                                <span>Compile kernel sendiri sesuai hardware</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-purple-400">→</span>
                                <span>Rice your desktop hingga level art</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Stabilitas & Performa -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-yellow-500/50 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-300">
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-8 h-8" fill="white" viewBox="0 0 24 24">
                            <path d="M13 2.03v2.02c4.39.54 7.5 4.53 6.96 8.92-.46 3.64-3.32 6.53-6.96 6.96v2.02c5.5-.55 9.5-5.43 8.95-10.93-.47-4.75-4.22-8.5-8.95-8.99zM11 2.03c-4.73.49-8.48 4.24-8.95 8.99-.55 5.5 3.45 10.38 8.95 10.93v-2.02c-3.64-.43-6.5-3.32-6.96-6.96C3.5 8.56 6.61 4.57 11 4.05V2.03z"/>
                        </svg>
                    </div>
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold text-yellow-400 mb-3">Stabilitas & Efisiensi Luar Biasa</h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Server Linux bisa berjalan bertahun-tahun tanpa restart. Resource management yang optimal membuat Linux ringan bahkan di hardware jadul. 
                            90%+ supercomputer dunia menggunakan Linux.
                        </p>
                        <div class="space-y-2">
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-yellow-400">→</span>
                                <span>Uptime hingga 1000+ hari tanpa reboot</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-yellow-400">→</span>
                                <span>RAM 512MB sudah bisa menjalankan Linux</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-yellow-400">→</span>
                                <span>No bloatware, no background telemetry</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Privacy & Control -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-300">
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-8 h-8" fill="white" viewBox="0 0 24 24">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
                            <circle cx="12" cy="8" r="2" fill="#0a0e27"/>
                        </svg>
                    </div>
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold text-indigo-400 mb-3">Privacy & Kontrol Penuh</h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Linux tidak mengumpulkan data pribadi Anda. Tidak ada forced updates, tidak ada telemetry ke server pihak ketiga. 
                            Anda yang mengendalikan sistem, bukan sebaliknya.
                        </p>
                        <div class="space-y-2">
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-indigo-400">→</span>
                                <span>Zero data collection tanpa izin</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-indigo-400">→</span>
                                <span>Update hanya ketika Anda mau</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-indigo-400">→</span>
                                <span>Full transparency pada setiap proses</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Ekosistem Development -->
            <div class="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-rose-500/50 hover:shadow-xl hover:shadow-rose-500/20 transition-all duration-300">
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-rose-500 to-red-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <svg class="w-8 h-8" fill="white" viewBox="0 0 24 24">
                            <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
                        </svg>
                    </div>
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold text-rose-400 mb-3">Ekosistem Development Terbaik</h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Semua tools development modern native di Linux. Package manager yang powerful, terminal yang canggih, 
                            dan environment yang sama dengan production server.
                        </p>
                        <div class="space-y-2">
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-rose-400">→</span>
                                <span>Docker, Kubernetes, Git native support</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-rose-400">→</span>
                                <span>Shell scripting & automation power</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm text-gray-400">
                                <span class="text-rose-400">→</span>
                                <span>Semua programming language well-supported</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
`;

document.getElementById('kelebihan-container').innerHTML = kelebihanHTML;