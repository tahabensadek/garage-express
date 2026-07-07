// Télécharge les visuels générés (Higgsfield) dans public/images/.
// Usage : node scripts/fetch-visuals.mjs
// À lancer depuis une machine avec accès internet normal (le CDN est bloqué
// par la politique réseau de certains environnements CI/sandbox).
import { createWriteStream } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import { get } from 'node:https'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const VISUALS = [
  {
    file: 'public/images/hero-premium.png',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_3G0ccJ5gV32niyIZg5PyIugy8Rw/hf_20260707_211119_3c0d03d3-0191-4600-926f-bc22753eeaca.png',
    desc: 'Hero principal — garage premium nocturne, plancher flake charcoal, VUS rouge',
  },
  {
    file: 'public/images/floor-macro.png',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_3G0ccJ5gV32niyIZg5PyIugy8Rw/hf_20260707_211128_c8ac510e-8d2e-4f66-9412-86687372b787.png',
    desc: 'Macro plancher polyaspartique glossy — hero /polyaspartique',
  },
  {
    file: 'public/images/garage-bright.png',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_3G0ccJ5gV32niyIZg5PyIugy8Rw/hf_20260707_211138_d087ca7f-9b4b-42da-8482-ee1ca01b182d.png',
    desc: 'Garage résidentiel lumineux — hero /epoxy-garage',
  },
]

function download(url, dest) {
  return new Promise((res, rej) => {
    get(url, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
        return download(r.headers.location, dest).then(res, rej)
      }
      if (r.statusCode !== 200) return rej(new Error(`HTTP ${r.statusCode} pour ${url}`))
      const out = createWriteStream(dest)
      r.pipe(out)
      out.on('finish', () => out.close(res))
      out.on('error', rej)
    }).on('error', rej)
  })
}

await mkdir(resolve(root, 'public/images'), { recursive: true })
for (const { file, url, desc } of VISUALS) {
  const dest = resolve(root, file)
  process.stdout.write(`→ ${file} (${desc})… `)
  await download(url, dest)
  console.log('OK')
}
console.log('\nVisuels téléchargés. Vérifie le rendu puis commit les images.')
