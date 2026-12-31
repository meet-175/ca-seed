import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'og-image.jpg',
        ],
        manifest: {
          id: '/',
          name: 'Chartered Seed Studio',
          short_name: 'Seed Studio',
          description:
            'Interactive CA Inter & CA Final exam simulations across Audit & Ethics, Corporate Laws & MCA filings, and Financial Management.',
          theme_color: '#0E0E10',
          background_color: '#0E0E10',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          // Precache app shell & core runtime only so initial phone install stays instant
          globPatterns: [
            '**/*.{html,css,ico,svg,woff,woff2}',
            'pwa-*.png',
            'apple-touch-icon.png',
            'assets/vendor-react-*.js',
            'assets/vendor-runtime-*.js',
            'assets/vendor-icons-*.js',
            'assets/index-*.js',
            'assets/app-core-*.js',
          ],
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//],
          maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
          runtimeCaching: [
            {
              urlPattern: /\/assets\/.*\.js$/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'studio-chunks-cache',
                expiration: {
                  maxEntries: 80,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /\/assets\/.*\.(webp|png|jpg|jpeg|svg)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'studio-images-cache',
                expiration: {
                  maxEntries: 40,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {statuses: [0, 200]},
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          // Avoid shipping duplicate bundled WebP images twice in dist/
          const dupWebpDir = path.join(distAssets, 'images');
          if (fs.existsSync(dupWebpDir)) {
            for (const name of fs.readdirSync(dupWebpDir)) {
              if (name.endsWith('.webp')) {
                fs.rmSync(path.join(dupWebpDir, name), {force: true});
              }
            }
          }
          // Drop unreferenced chat upload screenshots from production dist/
          const aistudioDir = path.join(distDir, 'assets', 'aistudio');
          if (fs.existsSync(aistudioDir)) {
            fs.rmSync(aistudioDir, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-runtime',
                test: /vite\/(preload-helper|modulepreload-polyfill)/,
                priority: 110,
              },
              {
                name: 'vendor-react',
                test: /\/node_modules\/(react|react-dom|scheduler)\//,
                priority: 100,
              },
              {
                name: 'vendor-icons',
                test: /\/node_modules\/lucide-react\//,
                priority: 95,
              },
              {
                name: 'vendor-firebase',
                test: /\/node_modules\/(@firebase\/(app|auth|util|component|logger)|firebase\/(app|auth))\//,
                priority: 92,
              },
              {
                name: 'vendor-firestore',
                test: /\/node_modules\/(@firebase\/(firestore|webchannel-wrapper)|firebase\/firestore|@grpc)\//,
                priority: 88,
              },
              {
                name: 'vendor-charts',
                test: /\/node_modules\/(recharts|d3-|victory-vendor|reselect|es-toolkit|@reduxjs|react-redux|immer|decimal\.js-light|eventemitter3)/,
                priority: 80,
              },
              {
                name: 'app-core',
                test: /\/src\/(context\/AuthContext|lib\/plans|lib\/firebase|components\/ReadingPreferencesControls|components\/CookieConsentBanner|components\/ChunkErrorBoundary|components\/SaveFailureToast|components\/BadgeUnlockToast|components\/BadgeIcon|data\/badges)(\.tsx?|$)/,
                priority: 70,
              },
              {
                name: 'data-audit-inter-ent',
                test: /\/src\/data\/inter\/ent-/,
                priority: 35,
              },
              {
                name: 'data-audit-inter-clause',
                test: /\/src\/data\/inter\/clause-checker-/,
                priority: 35,
              },
              {
                name: 'data-audit-inter',
                test: /\/src\/data\/inter\//,
                priority: 30,
              },
              {
                name: 'data-audit-final-sa',
                test: /\/src\/data\/final\/sa\d/,
                priority: 35,
              },
              {
                name: 'data-audit-final',
                test: /\/src\/data\/final\//,
                priority: 30,
              },
              {
                name: 'data-corp-ibc-sebi',
                test: /\/src\/data\/corp\/(ibc|sebi|dualRole)\//,
                priority: 35,
              },
              {
                name: 'data-corp-evidence',
                test: /\/src\/data\/corp\/auditEvidence\//,
                priority: 35,
              },
              {
                name: 'data-corp-final',
                test: /\/src\/data\/corp\/caFinal\//,
                priority: 30,
              },
              {
                name: 'data-corp-inter',
                test: /\/src\/data\/corp\//,
                priority: 25,
              },
              {
                name: 'data-filing',
                test: /\/src\/data\/filing\//,
                priority: 30,
              },
              {
                name: 'ui-filing',
                test: /\/src\/components\/filing-desk\//,
                priority: 30,
              },
              {
                name: 'ui-corp-engine',
                test: /\/src\/components\/corp-engine\//,
                priority: 25,
              },
              {
                name: 'track-fm-inter',
                test: /\/src\/(components\/fm-inter|data\/fmInter)\//,
                priority: 30,
              },
              {
                name: 'track-fm-final',
                test: /\/src\/(components\/fm-final|data\/fmFinal)\//,
                priority: 30,
              },
              {
                name: 'track-boardroom',
                test: /\/src\/(components\/boardroom|data\/boardroom)\//,
                priority: 30,
              },
              {
                name: 'ui-final-engine',
                test: /\/src\/components\/final-engine\//,
                priority: 30,
              },
              {
                name: 'wb-audit-gap',
                test: /\/src\/components\/workbenches\/Gap/,
                priority: 30,
              },
              {
                name: 'wb-audit-sa',
                test: /\/src\/components\/workbenches\/Sa/,
                priority: 30,
              },
              {
                name: 'wb-audit-misc',
                test: /\/src\/components\/workbenches\//,
                priority: 25,
              },
            ],
          },
        },
      },
      chunkSizeWarningLimit: 1500,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
