import sharp from 'sharp';
import { statSync } from 'node:fs';

const kb = (p) => (statSync(p).size / 1024).toFixed(0) + 'KB';

const jobs = [
  // Logo de la marca: se muestra ~150px, generamos hasta 480px para retina.
  { in: 'public/company/logotipocolor.png', out: 'public/company/logotipocolor.webp', width: 480, opts: { quality: 82 } },
  { in: 'public/company/logotipobn.png',    out: 'public/company/logotipobn.webp',    width: 480, opts: { quality: 82 } },
  // Fondo medieval a pantalla completa: 1600px de ancho basta y sobra.
  { in: 'src/assets/img/medievalpage.png',  out: 'src/assets/img/medievalpage.webp',  width: 1600, opts: { quality: 62 } },
];

for (const j of jobs) {
  const before = kb(j.in);
  await sharp(j.in).resize({ width: j.width, withoutEnlargement: true }).webp(j.opts).toFile(j.out);
  console.log(`${j.in} (${before}) -> ${j.out} (${kb(j.out)})`);
}
console.log('done');
