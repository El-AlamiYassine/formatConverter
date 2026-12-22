import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  const proxy = {
    '/api': {
      target: env.VITE_GATEWAY_URL,
      changeOrigin: true,
      rewrite: (p) => p.replace(/^\/api/, ''),
      // La gateway n'a pas de configuration CORS
      configure: (s) => s.on('proxyReq', (req) => req.removeHeader('origin')),
    },
  };
  return { plugins: [react()], server: { proxy }, preview: { proxy } };
});
