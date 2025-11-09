const sejarahHTML = `
<section id="sejarah" class="py-20 px-4">
    <div class="container mx-auto max-w-6xl">
        <!-- Section Header -->
        <div class="text-center mb-16">
            <div class="inline-flex items-center space-x-3 mb-4">
                <svg class="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
                <h2 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Sejarah & Filosofi
                </h2>
            </div>
            <p class="text-gray-400 text-lg">Perjalanan revolusioner dari hobi mahasiswa hingga mengubah dunia teknologi</p>
        </div>

        <!-- Timeline -->
        <div class="space-y-8">
            <!-- 1991 - Linus Torvalds -->
            <div class="group relative">
                <div class="flex items-start space-x-6">
                    <div class="flex-shrink-0">
                        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center font-bold text-xl">
                            91
                        </div>
                    </div>
                    <div class="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 group-hover:border-emerald-500/50 group-hover:shadow-xl group-hover:shadow-emerald-500/20 transition-all duration-300">
                        <div class="flex items-center space-x-2 mb-3">
                            <span class="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm font-semibold">1991</span>
                            <h3 class="text-2xl font-bold text-emerald-400">Kelahiran Linux</h3>
                        </div>
                        <p class="text-gray-300 leading-relaxed">
                            Linus Torvalds, mahasiswa Universitas Helsinki berusia 21 tahun, mengumumkan proyeknya di grup Usenet: 
                            <span class="text-emerald-400 italic">"Saya sedang membuat sistem operasi (gratis) (hanya hobi, tidak akan besar dan profesional seperti GNU)..."</span>
                            Ironisnya, "hobi" ini menjadi kernel yang menggerakkan miliaran perangkat di seluruh dunia.
                        </p>
                    </div>
                </div>
            </div>

            <!-- GNU Project -->
            <div class="group relative">
                <div class="flex items-start space-x-6">
                    <div class="flex-shrink-0">
                        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/>
                            </svg>
                        </div>
                    </div>
                    <div class="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 group-hover:border-purple-500/50 group-hover:shadow-xl group-hover:shadow-purple-500/20 transition-all duration-300">
                        <div class="flex items-center space-x-2 mb-3">
                            <span class="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm font-semibold">1983-1991</span>
                            <h3 class="text-2xl font-bold text-purple-400">GNU Project & Richard Stallman</h3>
                        </div>
                        <p class="text-gray-300 leading-relaxed">
                            Richard Stallman memulai GNU Project untuk menciptakan sistem operasi yang sepenuhnya free software. 
                            GNU menyediakan compiler (GCC), text editor (Emacs), shell, dan utilities penting. 
                            Ketika kernel Linux muncul, kombinasi <span class="text-purple-400 font-semibold">GNU/Linux</span> menciptakan sistem operasi lengkap yang sepenuhnya bebas.
                        </p>
                    </div>
                </div>
            </div>

            <!-- Open Source Philosophy -->
            <div class="group relative">
                <div class="flex items-start space-x-6">
                    <div class="flex-shrink-0">
                        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                                <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/>
                            </svg>
                        </div>
                    </div>
                    <div class="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 group-hover:border-cyan-500/50 group-hover:shadow-xl group-hover:shadow-cyan-500/20 transition-all duration-300">
                        <div class="flex items-center space-x-2 mb-3">
                            <h3 class="text-2xl font-bold text-cyan-400">Filosofi Open Source</h3>
                        </div>
                        <div class="space-y-4">
                            <p class="text-gray-300 leading-relaxed">
                                Linux dibangun di atas empat pilar kebebasan fundamental:
                            </p>
                            <div class="grid md:grid-cols-2 gap-4">
                                <div class="flex items-start space-x-3">
                                    <span class="text-cyan-400 text-xl">✓</span>
                                    <div>
                                        <p class="font-semibold text-cyan-400">Kebebasan Menjalankan</p>
                                        <p class="text-gray-400 text-sm">Program untuk tujuan apa pun</p>
                                    </div>
                                </div>
                                <div class="flex items-start space-x-3">
                                    <span class="text-cyan-400 text-xl">✓</span>
                                    <div>
                                        <p class="font-semibold text-cyan-400">Kebebasan Mempelajari</p>
                                        <p class="text-gray-400 text-sm">Dan memodifikasi source code</p>
                                    </div>
                                </div>
                                <div class="flex items-start space-x-3">
                                    <span class="text-cyan-400 text-xl">✓</span>
                                    <div>
                                        <p class="font-semibold text-cyan-400">Kebebasan Mendistribusi</p>
                                        <p class="text-gray-400 text-sm">Salinan ke siapa saja</p>
                                    </div>
                                </div>
                                <div class="flex items-start space-x-3">
                                    <span class="text-cyan-400 text-xl">✓</span>
                                    <div>
                                        <p class="font-semibold text-cyan-400">Kebebasan Membagikan</p>
                                        <p class="text-gray-400 text-sm">Versi modifikasi Anda</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Quote -->
        <div class="mt-12 bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-emerald-500/30 rounded-xl p-8">
            <div class="flex items-start space-x-4">
                <svg class="w-12 h-12 text-emerald-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <div>
                    <p class="text-xl text-gray-300 italic leading-relaxed mb-4">
                        "Software is like sex: it's better when it's free."
                    </p>
                    <p class="text-emerald-400 font-semibold">— Linus Torvalds</p>
                </div>
            </div>
        </div>
    </div>
</section>
`;

document.getElementById('sejarah-container').innerHTML = sejarahHTML;