import {fileURLToPath} from 'node:url';
import {defineConfig, normalizePath, transformWithOxc} from 'vite';

const src = normalizePath(fileURLToPath(new URL('./src/', import.meta.url)));
const jsx = {runtime: 'classic'};
const jsxInSourceJs = {
    name: 'jsx-in-source-js',
    enforce: 'pre',
    transform(code, id) {
        if (id.startsWith(src) && id.endsWith('.js')) {
            return transformWithOxc(code, id, {lang: 'jsx', jsx});
        }
    }
};

export default defineConfig({
    base: './',
    plugins: [jsxInSourceJs],
    server: {
        port: 3000,
        strictPort: true,
        fs: {
            allow: [
                fileURLToPath(new URL('.', import.meta.url)),
                fileURLToPath(new URL('../maps/svg/', import.meta.url))
            ]
        }
    },
    oxc: {jsx},
    optimizeDeps: {
        rolldownOptions: {plugins: [jsxInSourceJs], transform: {jsx}}
    },
    build: {
        outDir: 'build'
    }
});
