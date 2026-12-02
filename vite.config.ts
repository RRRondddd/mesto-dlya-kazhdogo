import { defineConfig } from 'vite';

const pagesBase = '/mesto-dlya-kazhdogo/';

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? pagesBase : '/',
}));
