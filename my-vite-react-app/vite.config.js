import { defineConfig } from 'vite';

export default defineConfig(async () => {
  // dynamically import the ESM-only plugin to avoid "ESM file cannot be loaded by require" errors
  const { default: react } = await import('@vitejs/plugin-react');
  return {
    plugins: [react()],
    base: '/hollies-maid-services/',
    server: {
      port: 3000,
    },
    build: {
      outDir: 'dist',
    },
  };
});
