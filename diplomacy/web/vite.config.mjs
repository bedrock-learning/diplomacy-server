import {fileURLToPath} from 'node:url';
import {defineConfig, normalizePath, transformWithOxc} from 'vite';

const src = normalizePath(fileURLToPath(new URL('./src/', import.meta.url)));
const jsx = {runtime: 'classic'};

export default defineConfig({
    base: './',
    plugins: [{
        name: 'jsx-in-source-js',
        enforce: 'pre',
        transform(code, id) {
            if (id.startsWith(src) && id.endsWith('.js')) {
                return transformWithOxc(code, id, {lang: 'jsx', jsx});
            }
        }
    }],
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
        rolldownOptions: {moduleTypes: {'.js': 'jsx'}}
    },
    build: {
        outDir: 'build'
    }
});
