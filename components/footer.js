const footerHTML = `
<footer class="py-16 px-4 bg-gray-900 border-t border-gray-800">
    <div class="container mx-auto max-w-6xl">
        <!-- Main Footer Content -->
        <div class="grid md:grid-cols-4 gap-8 mb-12">
            <!-- Brand -->
            <div class="md:col-span-2">
                <div class="flex items-center space-x-3 mb-4">
                    <svg class="w-10 h-10 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                    </svg>
                    <span class="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        Linux.id
                    </span>
                </div>
                <p class="text-gray-400 leading-relaxed mb-4">
                    Portal pembelajaran Linux berbahasa Indonesia. Membantu Anda memahami dan menguasai 
                    sistem operasi open source paling powerful di dunia.
                </p>
                <div class="flex items-center space-x-4">
                    <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                        </svg>
                    </a>
                    <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                        </svg>
                    </a>
                    <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                            <circle cx="4" cy="4" r="2"/>
                        </svg>
                    </a>
                </div>
            </div>

            <!-- Resources -->
            <div>
                <h4 class="text-lg font-bold text-emerald-400 mb-4">Resources</h4>
                <ul class="space-y-2">
                    <li>
                        <a href="https://www.kernel.org" target="_blank" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center space-x-2">
                            <span>→</span>
                            <span>Linux Kernel</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://www.gnu.org" target="_blank" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center space-x-2">
                            <span>→</span>
                            <span>GNU Project</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://wiki.archlinux.org" target="_blank" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center space-x-2">
                            <span>→</span>
                            <span>Arch Wiki</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://linuxcommand.org" target="_blank" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center space-x-2">
                            <span>→</span>
                            <span>Linux Command</span>
                        </a>
                    </li>
                </ul>
            </div>

            <!-- Communities -->
            <div>
                <h4 class="text-lg font-bold text-emerald-400 mb-4">Communities</h4>
                <ul class="space-y-2">
                    <li>
                        <a href="https://www.reddit.com/r/linux" target="_blank" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center space-x-2">
                            <span>→</span>
                            <span>r/linux</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://unix.stackexchange.com" target="_blank" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center space-x-2">
                            <span>→</span>
                            <span>Unix Stack Exchange</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://forum.ubuntu.com" target="_blank" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center space-x-2">
                            <span>→</span>
                            <span>Ubuntu Forum</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://itsfoss.com" target="_blank" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center space-x-2">
                            <span>→</span>
                            <span>It's FOSS</span>
                        </a>
                    </li>
                </ul>
            </div>
        </div>

        <!-- Bottom Bar -->
        <div class="border-t border-gray-800 pt-8">
            <div class="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                <p class="text-gray-400 text-sm text-center md:text-left">
                    © 2025 Linux.id - Educational purpose only. Linux® is a registered trademark of Linus Torvalds.
                </p>
                <div class="flex items-center space-x-6 text-sm">
                    <a href="#hero" class="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                        Back to Top ↑
                    </a>
                </div>
            </div>
        </div>

        <!-- Open Source Badge -->
        <div class="mt-8 text-center">
            <div class="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                <svg class="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span class="text-emerald-400 font-semibold text-sm">
                    Proudly Open Source & Free Forever
                </span>
            </div>
        </div>
    </div>
</footer>
`;

document.getElementById('footer-container').innerHTML = footerHTML;