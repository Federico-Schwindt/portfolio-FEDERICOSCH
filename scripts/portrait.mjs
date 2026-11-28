// Federico's portrait for the site (home "about" block, About page, schema image), from the Codex photo with the red phone.
// Source lives outside the repo. Run again only if the photo changes: node scripts/portrait.mjs
import sharp from 'sharp'
const cut = await sharp('D:/fede-images-post/work/fx4/k3-cut.png').trim().resize({ height: 1400 }).toBuffer({ resolveWithObject: true })
const W = 1031, left = Math.round((W - cut.info.width) / 2)
await sharp({ create: { width: W, height: 1400, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: cut.data, left, top: 0 }]).webp({ quality: 72, alphaQuality: 100 }).toFile('public/img/federico-phone.webp')
console.log('federico-phone.webp', W, 1400, 'photo width', cut.info.width)
