import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['icons/icon-192.png', 'icons/icon-512.png', 'apple-touch-icon.png'],
            manifest: {
                name: 'BeatFlow Metrônomo',
                short_name: 'BeatFlow',
                description: 'Metrônomo musical PWA com BPM, subdivisões, tap tempo, temas e contador de compassos.',
                theme_color: '#0f172a',
                background_color: '#0f172a',
                display: 'standalone',
                start_url: '/',
                lang: 'pt-BR',
                icons: [
                    {
                        src: 'icons/icon-192.png',
                        sizes: '192x192',
                        type: 'image/png'
                    },
                    {
                        src: 'icons/icon-512.png',
                        sizes: '512x512',
                        type: 'image/png'
                    },
                    {
                        src: 'icons/icon-512-maskable.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'maskable'
                    }
                ]
            },
            workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
                runtimeCaching: [
                    {
                        urlPattern: function (_a) {
                            var request = _a.request;
                            return request.destination === 'document';
                        },
                        handler: 'NetworkFirst',
                        options: {
                            cacheName: 'pages-cache'
                        }
                    },
                    {
                        urlPattern: function (_a) {
                            var request = _a.request;
                            return ['script', 'style', 'image'].includes(request.destination);
                        },
                        handler: 'StaleWhileRevalidate',
                        options: {
                            cacheName: 'assets-cache'
                        }
                    }
                ]
            }
        })
    ]
});
