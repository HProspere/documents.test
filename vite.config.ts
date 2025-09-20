import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';

import svgLoader from 'vite-svg-loader';

export default defineConfig(() => {
  const plugins = [
    vue(),
    svgLoader({ defaultImport: 'component' }),
  ];

  if (process.env.NODE_ENV !== 'production') {
    plugins.push(vueDevTools());
  }

  return {
    publicDir: './src/assets',
    plugins,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      },
    },
  };
})
