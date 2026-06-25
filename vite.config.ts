import react from '@vitejs/plugin-react-swc';

import path from 'path';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig(({ mode }) => ({
    plugins: [react(), tsconfigPaths()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    server: {
        port: 3000,
    },
    build: {
        chunkSizeWarningLimit: 1600,
    },

    define: {
        'process.env.NODE_ENV': `"${mode}"`,
    },
}));
