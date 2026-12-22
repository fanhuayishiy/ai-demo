import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function build() {
  const pkgPath = path.join(__dirname, 'node_modules', 'three', 'package.json');
  const licensePath = path.join(__dirname, 'node_modules', 'three', 'LICENSE');
  const threePkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const threeLicense = fs.readFileSync(licensePath, 'utf8').trim();

  const result = await esbuild.build({
    entryPoints: [path.join(__dirname, 'src', 'main.js')],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['chrome100', 'edge100'],
    minify: true,
    legalComments: 'none',
    write: false,
    define: {
      '__THREE_VERSION__': JSON.stringify(threePkg.version)
    }
  });

  const bundledJs = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
  const css = fs.readFileSync(path.join(__dirname, 'src', 'style.css'), 'utf8');
  const template = fs.readFileSync(path.join(__dirname, 'src', 'template.html'), 'utf8');

  const licenseBanner = [
    '/*',
    ` * Bundled with Three.js v${threePkg.version} (https://threejs.org/)`,
    ' *',
    ...threeLicense.split(/\r?\n/).map((line) => ' * ' + line),
    ' */'
  ].join('\n');

  const html = template
    .replace('/*__INLINE_CSS__*/', () => css)
    .replace('/*__INLINE_JS__*/', () => `${licenseBanner}\n${bundledJs}`);

  const outPath = path.join(__dirname, 'index.html');
  fs.writeFileSync(outPath, html, 'utf8');

  const sizeKB = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
  console.log(`Built ${outPath} (${sizeKB} KB, Three.js v${threePkg.version})`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
