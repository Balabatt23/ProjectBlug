const instalasiHTML = `
<section id="instalasi" class="py-20 px-4">
    <div class="container mx-auto max-w-6xl">
        <!-- Section Header -->
        <div class="text-center mb-16">
            <div class="inline-flex items-center space-x-3 mb-4">
                <svg class="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
                </svg>
                <h2 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Panduan Instalasi
                </h2>
            </div>
            <p class="text-gray-400 text-lg">Langkah-langkah dasar untuk memulai petualangan Linux Anda</p>
        </div>

        <!-- Installation Steps -->
        <div class="space-y-6">
            <!-- Step 1 -->
            <div class="group relative">
                <div class="flex items-start space-x-6">
                    <!-- Step Number -->
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-emerald-500/50">
                        1
                    </div>
                    <!-- Content -->
                    <div class="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 group-hover:border-emerald-500/50 group-hover:shadow-xl transition-all duration-300">
                        <h3 class="text-2xl font-bold text-emerald-400 mb-3 flex items-center">
                            <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"/>
                            </svg>
                            Download ISO Image
                        </h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Pilih distro yang sesuai (Ubuntu untuk pemula) dan download file ISO dari website resmi. 
                            Pilih versi LTS (Long Term Support) untuk stabilitas maksimal.
                        </p>
                        <div class="grid md:grid-cols-3 gap-3">
                            <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-3">
                                <p class="text-orange-400 font-semibold text-sm mb-1">Ubuntu</p>
                                <p class="text-gray-400 text-xs">ubuntu.com/download</p>
                            </div>
                            <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-3">
                                <p class="text-blue-400 font-semibold text-sm mb-1">Fedora</p>
                                <p class="text-gray-400 text-xs">fedoraproject.org</p>
                            </div>
                            <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-3">
                                <p class="text-red-400 font-semibold text-sm mb-1">Debian</p>
                                <p class="text-gray-400 text-xs">debian.org</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Step 2 -->
            <div class="group relative">
                <div class="flex items-start space-x-6">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-cyan-500/50">
                        2
                    </div>
                    <div class="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 group-hover:border-cyan-500/50 group-hover:shadow-xl transition-all duration-300">
                        <h3 class="text-2xl font-bold text-cyan-400 mb-3 flex items-center">
                            <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                            </svg>
                            Buat Bootable USB
                        </h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Gunakan tools seperti <span class="text-cyan-400 font-semibold">Rufus</span> (Windows), 
                            <span class="text-cyan-400 font-semibold">Etcher</span> (cross-platform), atau 
                            <span class="text-cyan-400 font-semibold">dd</span> command (Linux). 
                            USB minimal 8GB diperlukan.
                        </p>
                        <div class="bg-gray-900/70 border border-cyan-500/30 rounded-lg p-4 font-mono text-sm">
                            <div class="flex items-center space-x-2 mb-2">
                                <span class="text-cyan-400">$</span>
                                <span class="text-gray-300">// Untuk Linux users, gunakan dd:</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <span class="text-cyan-400">$</span>
                                <span class="text-emerald-400">sudo dd if=</span>
                                <span class="text-gray-300">ubuntu.iso</span>
                                <span class="text-emerald-400"> of=</span>
                                <span class="text-gray-300">/dev/sdX</span>
                                <span class="text-emerald-400"> bs=</span>
                                <span class="text-gray-300">4M status=progress</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Step 3 -->
            <div class="group relative">
                <div class="flex items-start space-x-6">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/50">
                        3
                    </div>
                    <div class="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 group-hover:border-purple-500/50 group-hover:shadow-xl transition-all duration-300">
                        <h3 class="text-2xl font-bold text-purple-400 mb-3 flex items-center">
                            <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                            </svg>
                            Boot dari USB & Konfigurasi BIOS
                        </h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Restart komputer, masuk ke BIOS/UEFI (biasanya tekan F2, F12, Del, atau Esc saat booting). 
                            Ubah boot order agar USB menjadi prioritas pertama. Disable Secure Boot jika diperlukan.
                        </p>
                        <div class="grid md:grid-cols-2 gap-3">
                            <div class="flex items-center space-x-2 text-sm">
                                <span class="text-purple-400">→</span>
                                <span class="text-gray-300">Boot Priority: USB First</span>
                            </div>
                            <div class="flex items-center space-x-2 text-sm">
                                <span class="text-purple-400">→</span>
                                <span class="text-gray-300">Secure Boot: Disabled (opsional)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Step 4 -->
            <div class="group relative">
                <div class="flex items-start space-x-6">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-yellow-500/50">
                        4
                    </div>
                    <div class="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 group-hover:border-yellow-500/50 group-hover:shadow-xl transition-all duration-300">
                        <h3 class="text-2xl font-bold text-yellow-400 mb-3 flex items-center">
                            <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/>
                            </svg>
                            Partisi Disk (Penting!)
                        </h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Pilih antara <span class="text-yellow-400 font-semibold">dual-boot</span> (Linux + Windows) atau 
                            <span class="text-yellow-400 font-semibold">full install</span>. 
                            Untuk dual-boot, buat partisi kosong minimal 25GB. Installer modern biasanya otomatis mendeteksi Windows.
                        </p>
                        <div class="space-y-2">
                            <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-3">
                                <p class="text-yellow-400 font-semibold text-sm mb-1">Rekomendasi Partisi Manual:</p>
                                <div class="space-y-1 text-xs text-gray-400">
                                    <p>• <span class="text-emerald-400">/boot/efi</span> - 512MB (FAT32) untuk UEFI</p>
                                    <p>• <span class="text-emerald-400">/</span> (root) - 30GB+ (ext4)</p>
                                    <p>• <span class="text-emerald-400">/home</span> - Sisanya (ext4) untuk data personal</p>
                                    <p>• <span class="text-emerald-400">swap</span> - 2x RAM (untuk hibernation)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Step 5 -->
            <div class="group relative">
                <div class="flex items-start space-x-6">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-rose-500 to-red-500 rounded-full flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-rose-500/50">
                        5
                    </div>
                    <div class="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 group-hover:border-rose-500/50 group-hover:shadow-xl transition-all duration-300">
                        <h3 class="text-2xl font-bold text-rose-400 mb-3 flex items-center">
                            <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                            </svg>
                            Setup User & Desktop Environment
                        </h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Pilih nama pengguna, password, dan lokasi. Pilih Desktop Environment favorit (GNOME, KDE Plasma, XFCE, dll). 
                            Installer akan otomatis menyelesaikan proses instalasi.
                        </p>
                        <div class="grid md:grid-cols-4 gap-2">
                            <div class="bg-gray-900/50 border border-gray-700 rounded p-2 text-center">
                                <p class="text-rose-400 font-semibold text-xs">GNOME</p>
                                <p class="text-gray-500 text-xs">Modern</p>
                            </div>
                            <div class="bg-gray-900/50 border border-gray-700 rounded p-2 text-center">
                                <p class="text-rose-400 font-semibold text-xs">KDE</p>
                                <p class="text-gray-500 text-xs">Powerful</p>
                            </div>
                            <div class="bg-gray-900/50 border border-gray-700 rounded p-2 text-center">
                                <p class="text-rose-400 font-semibold text-xs">XFCE</p>
                                <p class="text-gray-500 text-xs">Lightweight</p>
                            </div>
                            <div class="bg-gray-900/50 border border-gray-700 rounded p-2 text-center">
                                <p class="text-rose-400 font-semibold text-xs">Cinnamon</p>
                                <p class="text-gray-500 text-xs">Classic</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Step 6 -->
            <div class="group relative">
                <div class="flex items-start space-x-6">
                    <div class="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-emerald-500/50">
                        6
                    </div>
                    <div class="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 group-hover:border-emerald-500/50 group-hover:shadow-xl transition-all duration-300">
                        <h3 class="text-2xl font-bold text-emerald-400 mb-3 flex items-center">
                            <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                            </svg>
                            Update Sistem & Install Driver
                        </h3>
                        <p class="text-gray-300 leading-relaxed mb-4">
                            Setelah booting pertama kali, update sistem dan install driver yang diperlukan (terutama GPU).
                        </p>
                        <div class="bg-gray-900/70 border border-emerald-500/30 rounded-lg p-4 font-mono text-sm space-y-2">
                            <div class="flex items-center space-x-2">
                                <span class="text-emerald-400">$</span>
                                <span class="text-gray-300">sudo apt update && sudo apt upgrade -y</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <span class="text-emerald-400">$</span>
                                <span class="text-gray-300">sudo ubuntu-drivers autoinstall</span>
                                <span class="text-gray-500"># GPU drivers</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <span class="text-emerald-400">$</span>
                                <span class="text-gray-300">sudo reboot</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tips Box -->
        <div class="mt-12 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 rounded-xl p-6">
            <div class="flex items-start space-x-4">
                <svg class="w-8 h-8 text-emerald-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
                <div>
                    <h4 class="text-xl font-bold text-emerald-400 mb-2">Pro Tips untuk Pemula</h4>
                    <ul class="space-y-2 text-gray-300">
                        <li class="flex items-start space-x-2">
                            <span class="text-emerald-400 mt-1">✓</span>
                            <span>Backup data penting sebelum instalasi!</span>
                        </li>
                        <li class="flex items-start space-x-2">
                            <span class="text-emerald-400 mt-1">✓</span>
                            <span>Coba Live USB dulu untuk test hardware compatibility sebelum install permanent</span>
                        </li>
                        <li class="flex items-start space-x-2">
                            <span class="text-emerald-400 mt-1">✓</span>
                            <span>Dual-boot direkomendasikan untuk transisi smooth dari Windows</span>
                        </li>
                        <li class="flex items-start space-x-2">
                            <span class="text-emerald-400 mt-1">✓</span>
                            <span>Install Linux di SSD untuk performa optimal</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>
`;

document.getElementById('instalasi-container').innerHTML = instalasiHTML;