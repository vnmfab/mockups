import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'redirect-root-to-mockup1',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const [pathname, search] = (req.url || '').split('?');
          if (pathname === '/' || pathname === '') {
            const query = search ? `?${search}` : '';
            if (!query.includes('current')) {
              res.writeHead(302, { Location: `/mockup1${query}` });
              res.end();
              return;
            }
          }
          next();
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const [pathname, search] = (req.url || '').split('?');
          if (pathname === '/' || pathname === '') {
            const query = search ? `?${search}` : '';
            if (!query.includes('current')) {
              res.writeHead(302, { Location: `/mockup1${query}` });
              res.end();
              return;
            }
          }
          next();
        });
      },
    },
  ],
  server: {
    open: '/mockup1',
  },
});

