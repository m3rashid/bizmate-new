import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { TanStackRouterVite as tanstackRouter } from '@tanstack/router-plugin/vite';

export default defineConfig({
  plugins: [
    tanstackRouter({ target: 'solid', autoCodeSplitting: true }),
    solid(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
