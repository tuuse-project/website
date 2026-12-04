import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'

const input = 'public/images/events/21-11-26/original'
const output = 'public/images/events/21-11-26/optimized'
const thumbs = 'public/images/events/21-11-26/thumbnails'

await fs.mkdir(output, { recursive: true })
await fs.mkdir(thumbs, { recursive: true })

const files = await fs.readdir(input)

for (const file of files) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue

  const name = path.parse(file).name

  await sharp(path.join(input, file))
    .rotate()
    .webp({ quality: 85 })
    .toFile(path.join(output, `${name}.webp`))

  await sharp(path.join(input, file))
    .rotate()
    .resize({ width: 500, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(path.join(thumbs, `${name}.webp`))

  console.log(`Optimized: ${file}`)
}