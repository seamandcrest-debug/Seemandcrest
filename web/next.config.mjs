import { fileURLToPath } from 'node:url';

export default {
  reactStrictMode: false, // the studio engine attaches DOM listeners once; strict-mode double effects would duplicate them
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  async rewrites() {
    return [{ source: '/favicon.ico', destination: '/icon.png' }];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
    }];
  },
};
