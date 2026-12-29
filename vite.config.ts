import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

// Rewrites two lines in third-party bundles that the bundler would otherwise warn about.
const vendorFixes: Plugin = {
  name: 'vendor-fixes',
  transform(code, id) {
    // Indirect eval runs in global scope, like the <script> tag it stands in for.
    if (id.includes('/@wistia/wistia-player/')) return code.replace('return eval(src);', 'return (0, eval)(src);');
    // A CommonJS export guard left inside an ES module, where `exports` does not exist.
    if (id.includes('/dashjs/')) return code.replace('"undefined"!=typeof exports&&', 'false&&');
  },
};

export default defineConfig({
  plugins: [
    vendorFixes,
    tailwindcss(),
    sveltekit({
      // Consult https://svelte.dev/docs/kit/integrations
      // for more information about preprocessors
      preprocess: vitePreprocess(),

      // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
      // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
      // See https://svelte.dev/docs/kit/adapters for more information about adapters.
      adapter: adapter({ fallback: '404.html' }),
    }),
  ],
  server: { port: 12001, strictPort: true },
  build: {
    sourcemap: false,
    cssMinify: 'lightningcss',
    target: 'esnext',
    assetsInlineLimit: 4096,
    // Video SDKs (<Media>) and Shiki grammars (<CodeBlock>) are large single files, loaded on demand.
    chunkSizeWarningLimit: 900,
    rolldownOptions: {
      checks: { pluginTimings: false },
    },
  },
  optimizeDeps: {
    include: [
      '@lucide/svelte',
      '@videojs/html',
      'bits-ui',
      'clsx',
      'mode-watcher',
      'tailwind-merge',
      'tailwind-variants',
    ],
  },
});
