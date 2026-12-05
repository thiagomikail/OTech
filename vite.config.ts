/// <reference lib="es2020" />
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * A base da caixa de perguntas do Mercado, em /mercado/base.json: é o que
 * api/perguntar.ts lê. Sai de scripts/mercado-base.ts, rodado à parte — se
 * este arquivo importasse o src/, o `tsc -b` compilaria o src/ junto. O
 * child_process vem por import dinâmico porque o projeto não tem @types/node.
 */
const mercadoBase = (): Plugin => ({
  name: 'mercado-base',
  async generateBundle() {
    const { execFileSync } = await import('node:child_process' as string);
    const source: string = execFileSync('node', ['--import', 'tsx', 'scripts/mercado-base.ts'], { encoding: 'utf8' });
    this.emitFile({ type: 'asset', fileName: 'mercado/base.json', source });
  },
});

/**
 * No key may reach the browser. Vite copies every VITE_ variable the code reads
 * into the public JavaScript — that is how the Gemini key once became public.
 * The build fails if the value of any variable named like a secret (KEY,
 * SECRET, TOKEN, PASSWORD) shows up in a file about to be published.
 */
const noSecretsInBundle = (mode: string): Plugin => ({
  name: 'no-secrets-in-bundle',
  apply: 'build',
  generateBundle(_options, bundle) {
    const env = loadEnv(mode, '.', ''); // every variable: .env files and the environment
    const secrets = Object.entries(env).filter(
      ([name, value]) => /KEY|SECRET|TOKEN|PASSWORD/i.test(name) && value.trim().length >= 12 && value.trim() !== 'your_google_api_key_here',
    );
    for (const file of Object.values(bundle)) {
      const text = file.type === 'chunk' ? file.code : typeof file.source === 'string' ? file.source : '';
      for (const [name, value] of secrets) {
        if (text.includes(value.trim())) this.error(`${name} would be published in ${file.fileName}. Keys stay server-side (api/), never in a VITE_ variable the app reads.`);
      }
    }
  },
});

// https://vitejs.dev/config/
// One page per app: the workbench home at /, the FMEA at /fmea/, PetriPLC at /petri/, Yield at /yield/ and Mercado at /mercado/.
export default defineConfig(async ({ mode }) => {
  // The production headers (vercel.json) on `vite preview` too, so the e2e tests run the build under the
  // site's Content-Security-Policy. Not on `vite dev`: its hot reload needs inline scripts.
  const { readFileSync } = await import('node:fs' as string);
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')) as { headers: { source: string; headers: { key: string; value: string }[] }[] };
  const headers = Object.fromEntries((vercel.headers.find((h) => h.source === '/(.*)')?.headers ?? []).map((h) => [h.key, h.value]));

  return {
    plugins: [react(), tailwindcss(), mercadoBase(), noSecretsInBundle(mode)],
    preview: { headers },
    build: {
      rollupOptions: {
        input: {
          main: 'index.html',
          fmea: 'fmea/index.html',
          petri: 'petri/index.html',
          yield: 'yield/index.html',
          mercado: 'mercado/index.html',
          mercadoAjuda: 'mercado/ajuda/index.html',
        },
      },
    },
  };
});
