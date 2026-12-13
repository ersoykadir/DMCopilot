import { mkdir, cp, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
await mkdir(output, { recursive: true });
for (const name of ['index.html', 'app.js', 'model.js', 'checks.js', 'preparation.js', 'scenarios.js', 'scenarios', 'styles.css', 'assets', 'docs']) {
  await cp(path.join(root, name), path.join(output, name), { recursive: true });
}
await writeFile(path.join(output, '.nojekyll'), '');
console.log('GitHub Pages için statik dosyalar hazır: dist/');
