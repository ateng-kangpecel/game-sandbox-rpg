import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: false,
    watch: {
      // Abaikan file arsip (.zip) agar Vite tidak crash (EBUSY) saat folder di-zip
      ignored: ['**/*.zip']
    }
  },
  test: {
    environment: 'node',
    globals: true
  }
});
