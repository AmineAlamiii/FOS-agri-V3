import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));

/**
 * Hébergement statique (GitHub Pages) : chaque adresse du site doit renvoyer
 * index.html, où React prend le relais. Le build copie donc index.html pour chaque
 * page (dist/contact.html sert l'adresse /contact, sans redirection) et en 404.html.
 * Ces copies sont générées : le code source ne contient aucune page HTML.
 */
function staticRoutesPlugin() {
  return {
    name: 'fos-static-routes',
    apply: 'build',
    closeBundle() {
      const dist = join(root, 'dist');
      const source = readFileSync(join(root, 'src/app/routes.js'), 'utf8');
      const paths = [...source.matchAll(/path: '([^']+)'/g)].map((match) => match[1]).filter((path) => path !== '/')
        // Démonstration adhérent retirée du VPS (voir src/config/memberDemo.js).
        .filter((path) => process.env.VITE_MEMBER_DEMO !== 'off' || path !== '/espace-adherent/mon-espace');
      paths.forEach((path) => {
        const file = join(dist, `${path}.html`);
        mkdirSync(join(file, '..'), { recursive: true });
        copyFileSync(join(dist, 'index.html'), file);
        // Nginx peut servir /contact/ via un dossier, même sans règle SPA.
        const directory = join(dist, path);
        mkdirSync(directory, { recursive: true });
        copyFileSync(join(dist, 'index.html'), join(directory, 'index.html'));
      });
      copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));
    }
  };
}

export default defineConfig({
  // GitHub Pages sert le site depuis /<dépôt>/ — BASE_PATH est défini dans le workflow.
  base: process.env.BASE_PATH || '/',
  plugins: [
    // Runtime JSX maison : isole les nombres en arabe comme l'ancien site.
    react({ jsxImportSource: '@/lib/jsx' }),
    {
      // Ce runtime fait partie du code du projet : il ne doit pas être figé dans le
      // cache des dépendances de Vite (sinon ses modifications ne sont pas prises en compte).
      name: 'fos-jsx-runtime-from-source',
      config(config) {
        const isRuntime = (id) => id.startsWith('@/lib/jsx');
        config.optimizeDeps = config.optimizeDeps || {};
        config.optimizeDeps.include = (config.optimizeDeps.include || []).filter((id) => !isRuntime(id));
        config.optimizeDeps.exclude = [...(config.optimizeDeps.exclude || []), '@/lib/jsx/jsx-runtime', '@/lib/jsx/jsx-dev-runtime'];
      }
    },
    staticRoutesPlugin()
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },
  server: {
    port: 5173
  },
  build: {
    // public/assets contient les médias du site : les fichiers compilés vont dans static/.
    assetsDir: 'static',
    // Les deux cartes SVG (accueil, conventions médicales) pèsent ~1,2 Mo chacune.
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // React et les bibliothèques dans un fichier commun, mis en cache entre les pages.
        // pdf.js (volumineux) reste à part : chargé seulement par la visionneuse /document.
        manualChunks: (id) => {
          if (!id.includes('node_modules')) return undefined;
          return id.includes('pdfjs-dist') ? 'pdfjs' : 'vendor';
        },
        // Worker de pdf.js publié en .js : nginx (VPS) ne connaît pas toujours le type .mjs.
        assetFileNames: (asset) => (
          asset.names?.some((name) => name.endsWith('.mjs')) ? 'static/[name]-[hash].js' : 'static/[name]-[hash][extname]'
        )
      }
    }
  }
});
