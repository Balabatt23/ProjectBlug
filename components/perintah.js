const perintahHTML = `
<section id="perintah" class="py-20 px-4 bg-gradient-to-b from-transparent to-gray-900/50">
    <div class="container mx-auto max-w-6xl">
        <!-- Section Header -->
        <div class="text-center mb-16">
            <div class="inline-flex items-center space-x-3 mb-4">
                <svg class="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                <h2 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Perintah Terminal Dasar
                </h2>
            </div>
            <p class="text-gray-400 text-lg">Master command line untuk unlock true power of Linux</p>
        </div>

        <!-- Terminal Simulator -->
        <div class="mb-12 bg-gray-900 border-2 border-emerald-500/30 rounded-xl overflow-hidden shadow-2xl shadow-emerald-500/20">
            <!-- Terminal Header -->
            <div class="bg-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-700">
                <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                    <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div class="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span class="text-gray-400 text-sm font-semibold">user@linux:~$</span>
                <div class="w-20"></div>
            </div>
            <!-- Terminal Body -->
            <div class="p-6 font-mono text-sm space-y-4">
                <div class="space-y-1">
                    <div class="flex items-center space-x-2">
                        <span class="text-emerald-400">user@linux:~$</span>
                        <span class="text-gray-300">pwd</span>
                    </div>
                    <div class="text-gray-400 pl-8">/home/user</div>
                </div>
                <div class="space-y-1">
                    <div class="flex items-center space-x-2">
                        <span class="text-emerald-400">user@linux:~$</span>
                        <span class="text-gray-300">ls -la</span>
                    </div>
                    <div class="text-gray-400 pl-8 space-y-0.5">
                        <div>drwxr-xr-x 18 user user 4096 Nov  9 10:30 .</div>
                        <div>drwxr-xr-x  3 root root 4096 Nov  8 09:15 ..</div>
                        <div>drwxr-xr-x  2 user user 4096 Nov  9 10:28 Documents</div>
                        <div>drwxr-xr-x  3 user user 4096 Nov  9 09:45 Downloads</div>
                    </div>
                </div>
                <div class="space-y-1">
                    <div class="flex items-center space-x-2">
                        <span class="text-emerald-400">user@linux:~$</span>
                        <span class="text-gray-300 animate-pulse">_</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Command Categories -->
        <div class="grid md:grid-cols-2 gap-6">
            <!-- Navigation Commands -->
            <div class="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300">
                <div class="flex items-center space-x-3 mb-4">
                    <div class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
                        <svg class="w-6 h-6" fill="white" viewBox="0 0 24 24">
                            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                        </svg>
                    </div>
                    <h3 class="text-2xl font-bold text-emerald-400">Navigasi File System</h3>
                </div>
                <div class="space-y-4">
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-emerald-400 font-bold">pwd</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Print Working Dir</span>
                        </div>
                        <p class="text-gray-300 text-sm">Menampilkan direktori saat ini</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-emerald-400 font-bold">ls -lah</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">List</span>
                        </div>
                        <p class="text-gray-300 text-sm">List semua file dengan detail (-l), termasuk hidden (-a), human-readable size (-h)</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-emerald-400 font-bold">cd /path/to/dir</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Change Dir</span>
                        </div>
                        <p class="text-gray-300 text-sm mb-2">Pindah ke direktori tertentu</p>
                        <div class="text-xs text-gray-400 space-y-1">
                            <div>• <code class="text-cyan-400">cd ~</code> → Home directory</div>
                            <div>• <code class="text-cyan-400">cd ..</code> → Direktori parent</div>
                            <div>• <code class="text-cyan-400">cd -</code> → Direktori sebelumnya</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- File Operations -->
            <div class="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300">
                <div class="flex items-center space-x-3 mb-4">
                    <div class="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                        <svg class="w-6 h-6" fill="white" viewBox="0 0 24 24">
                            <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
                        </svg>
                    </div>
                    <h3 class="text-2xl font-bold text-cyan-400">Operasi File</h3>
                </div>
                <div class="space-y-4">
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-cyan-400 font-bold">cp source dest</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Copy</span>
                        </div>
                        <p class="text-gray-300 text-sm mb-2">Copy file/folder</p>
                        <div class="text-xs text-gray-400">
                            <code class="text-cyan-400">cp -r folder/ backup/</code> → Copy recursive (folder)
                        </div>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-cyan-400 font-bold">mv source dest</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Move/Rename</span>
                        </div>
                        <p class="text-gray-300 text-sm">Pindahkan atau rename file</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-cyan-400 font-bold">rm -rf file</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-red-900 rounded">⚠ Danger</span>
                        </div>
                        <p class="text-gray-300 text-sm">Hapus file/folder permanent (tanpa recycle bin!)</p>
                    </div>
                </div>
            </div>

            <!-- System Info -->
            <div class="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300">
                <div class="flex items-center space-x-3 mb-4">
                    <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                        <svg class="w-6 h-6" fill="white" viewBox="0 0 24 24">
                            <path d="M13 2.03v2.02c4.39.54 7.5 4.53 6.96 8.92-.46 3.64-3.32 6.53-6.96 6.96v2.02c5.5-.55 9.5-5.43 8.95-10.93-.47-4.75-4.22-8.5-8.95-8.99zm-2 .02c-4.73.49-8.48 4.24-8.95 8.99-.55 5.5 3.45 10.38 8.95 10.93v-2.02c-3.64-.43-6.5-3.32-6.96-6.96C3.5 8.58 6.61 4.59 11 4.07V2.05zM12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6z"/>
                        </svg>
                    </div>
                    <h3 class="text-2xl font-bold text-purple-400">Informasi Sistem</h3>
                </div>
                <div class="space-y-4">
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-purple-400 font-bold">uname -a</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Kernel Info</span>
                        </div>
                        <p class="text-gray-300 text-sm">Info kernel dan sistem operasi</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-purple-400 font-bold">top / htop</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Task Manager</span>
                        </div>
                        <p class="text-gray-300 text-sm">Monitor proses dan resource real-time</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-purple-400 font-bold">df -h</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Disk Usage</span>
                        </div>
                        <p class="text-gray-300 text-sm">Lihat penggunaan disk space</p>
                    </div>
                </div>
            </div>

            <!-- Package Management -->
            <div class="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-yellow-500/50 transition-all duration-300">
                <div class="flex items-center space-x-3 mb-4">
                    <div class="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center">
                        <svg class="w-6 h-6" fill="white" viewBox="0 0 24 24">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                        </svg>
                    </div>
                    <h3 class="text-2xl font-bold text-yellow-400">Package Manager</h3>
                </div>
                <div class="space-y-4">
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-yellow-400 font-bold">sudo apt update</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Debian/Ubuntu</span>
                        </div>
                        <p class="text-gray-300 text-sm">Update daftar package terbaru</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-yellow-400 font-bold">sudo apt upgrade</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Debian/Ubuntu</span>
                        </div>
                        <p class="text-gray-300 text-sm">Upgrade semua package terinstall</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-yellow-400 font-bold">sudo apt install pkg</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Install</span>
                        </div>
                        <p class="text-gray-300 text-sm mb-2">Install software baru</p>
                        <div class="text-xs text-gray-400 space-y-1">
                            <div>• Fedora: <code class="text-yellow-400">sudo dnf install</code></div>
                            <div>• Arch: <code class="text-yellow-400">sudo pacman -S</code></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Permissions -->
            <div class="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-rose-500/50 transition-all duration-300">
                <div class="flex items-center space-x-3 mb-4">
                    <div class="w-12 h-12 bg-gradient-to-br from-rose-500 to-red-600 rounded-lg flex items-center justify-center">
                        <svg class="w-6 h-6" fill="white" viewBox="0 0 24 24">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                        </svg>
                    </div>
                    <h3 class="text-2xl font-bold text-rose-400">Permissions & Users</h3>
                </div>
                <div class="space-y-4">
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-rose-400 font-bold">sudo command</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-red-900 rounded">Root Access</span>
                        </div>
                        <p class="text-gray-300 text-sm">Jalankan command sebagai superuser (root)</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-rose-400 font-bold">chmod 755 file</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Change Mode</span>
                        </div>
                        <p class="text-gray-300 text-sm mb-2">Ubah permission file</p>
                        <div class="text-xs text-gray-400">
                            rwx(7)=read+write+execute, rw(6), r-x(5)
                        </div>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-rose-400 font-bold">chown user:group</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Change Owner</span>
                        </div>
                        <p class="text-gray-300 text-sm">Ubah ownership file</p>
                    </div>
                </div>
            </div>

            <!-- Networking -->
            <div class="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-indigo-500/50 transition-all duration-300">
                <div class="flex items-center space-x-3 mb-4">
                    <div class="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <svg class="w-6 h-6" fill="white" viewBox="0 0 24 24">
                            <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
                        </svg>
                    </div>
                    <h3 class="text-2xl font-bold text-indigo-400">Networking</h3>
                </div>
                <div class="space-y-4">
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-indigo-400 font-bold">ping google.com</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Test Connection</span>
                        </div>
                        <p class="text-gray-300 text-sm">Test koneksi ke host</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-indigo-400 font-bold">ip addr show</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">IP Info</span>
                        </div>
                        <p class="text-gray-300 text-sm">Lihat IP address network interfaces</p>
                    </div>
                    <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                        <div class="flex items-start justify-between mb-2">
                            <code class="text-indigo-400 font-bold">wget url</code>
                            <span class="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">Download</span>
                        </div>
                        <p class="text-gray-300 text-sm">Download file dari URL</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Cheat Sheet Download -->
        <div class="mt-12 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 rounded-xl p-8 text-center">
            <svg class="w-16 h-16 text-emerald-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
            <h4 class="text-2xl font-bold text-emerald-400 mb-2">Master the Terminal!</h4>
            <p class="text-gray-300 mb-6 max-w-2xl mx-auto">
                Command line adalah jantung dari Linux. Semakin Anda familiar dengan terminal, 
                semakin powerful dan produktif workflow Anda. Practice makes perfect!
            </p>
            <div class="flex flex-wrap justify-center gap-3">
                <span class="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm">
                    💡 Tip: Gunakan Tab untuk autocomplete
                </span>
                <span class="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm">
                    💡 Tip: Arrow Up untuk command history
                </span>
                <span class="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm">
                    💡 Tip: man command untuk manual
                </span>
            </div>
        </div>
    </div>
</section>
`;

document.getElementById('perintah-container').innerHTML = perintahHTML;