import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    plugins: [
        {
            name: 'voidx-client-styles',
            apply: 'build',
            generateBundle() {
                const url = new URL(import.meta.resolve('@voidx.at/client/style.css'));
                this.emitFile({
                    type: 'asset',
                    fileName: 'style.css',
                    source: readFileSync(url),
                });
            },
        },
    ],
    test: {
        environment: 'jsdom',
    },
    environments: {
        client: {
            build: {
                lib: {
                    entry: { index: 'src/index.ts', register: 'src/register.ts' },
                    formats: ['es', 'cjs'],
                    fileName: (format, entry) => entry + (format === 'es' ? '.js' : '.cjs'),
                },
                rolldownOptions: {
                    external: ['lit', '@voidx.at/client'],
                    // Keep shared code in the register entry instead of a separate chunk.
                    preserveEntrySignatures: 'allow-extension',
                },
            },
        },
        browser: {
            consumer: 'client',
            build: {
                emptyOutDir: false,
                lib: {
                    entry: 'src/index.ts',
                    formats: ['es'],
                    fileName: () => 'voidx-lit.js',
                },
                rolldownOptions: { external: ['lit'] },
            },
        },
    },
    builder: {
        async buildApp(builder) {
            await builder.build(builder.environments.client);
            await builder.build(builder.environments.browser);
        },
    },
});
