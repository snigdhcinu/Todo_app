import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  esbuild: {
    sourcemap: true, // helps during `vite dev` (esbuild transforms)
  },
  build: {
    sourcemap: true, // or "inline" to embed maps in the files
  },
})

