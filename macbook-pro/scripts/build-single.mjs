import { build } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function run() {
  console.log('[build:single] Building self-contained IIFE bundle...');
  await build({
    configFile: path.join(rootDir, 'vite.single.config.ts'),
  });

  const distDir = path.join(rootDir, 'dist-single');
  const jsPath = path.join(distDir, 'bundle.js');
  const cssPath = path.join(distDir, 'bundle.css');
  const indexHtmlPath = path.join(rootDir, 'index.html');
  const outHtmlPath = path.join(rootDir, 'MacBook-Pro.html');

  const jsCode = fs.readFileSync(jsPath, 'utf8');
  const cssCode = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : '';
  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');

  // Escape any closing script tags inside JS string literals so HTML parser never terminates early
  const safeJs = jsCode.replace(/<\/script/gi, '<\\/script');
  const safeCss = cssCode.replace(/<\/style/gi, '<\\/style');

  const inlineStyle = `<style>\n${safeCss}\n</style>`;
  const inlineScript = `<script>\n${safeJs}\n</script>`;

  let finalHtml = templateHtml
    .replace(/<script\s+type="module"\s+src="[^"]+"><\/script>/i, () => inlineScript)
    .replace(/<\/head>/i, () => `${inlineStyle}\n</head>`);

  if (!finalHtml.includes(inlineScript.slice(0, 40))) {
    throw new Error('Failed to inject inline script into index.html template.');
  }

  fs.writeFileSync(outHtmlPath, finalHtml, 'utf8');
  const sizeKB = (Buffer.byteLength(finalHtml, 'utf8') / 1024).toFixed(1);
  console.log(`[build:single] Wrote standalone MacBook-Pro.html (${sizeKB} KB)`);

  // Clean temporary build folder
  fs.rmSync(distDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('[build:single] Failed:', err);
  process.exit(1);
});
