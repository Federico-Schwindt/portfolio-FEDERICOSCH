// Images and the short film for the Cardanic case study.
// Screens come from scripts/.shots/cd (captured from the live concept store), renders and the film from the
// project folder outside this repo. Run again only if the store or the renders change: node scripts/cardanic-assets.mjs
import sharp from 'sharp'
import { execFileSync } from 'node:child_process'
const C = 'D:/Websites/cardanic.pl/', S = 'scripts/.shots/cd/'
const jpg = (q = 82) => ({ quality: q, mozjpeg: true })
const screen = (src, out, q) => sharp(src).resize(1440, 900, { fit: 'cover', position: 'top' }).jpeg(jpg(q)).toFile('public/' + out)

await screen(S + 'home.jpg', 'work/cardanic.jpg')
await sharp(S + 'home.jpg').resize(720, 450, { fit: 'cover', position: 'top' }).jpeg(jpg(78)).toFile('public/work/sm/cardanic.jpg')
await screen(S + 'home.jpg', 'case/cardanic-1.jpg')
await screen(S + 'shop.jpg', 'case/cardanic-2.jpg')
await screen(S + 'product.jpg', 'case/cardanic-3.jpg')
await screen(S + 'custom.jpg', 'case/cardanic-4.jpg')
await screen(S + 'custom.jpg', 'case/cardanic-config.jpg')
await screen(S + 'home-2700.jpg', 'case/cardanic-catalog.jpg')
await screen(S + 'track.jpg', 'case/cardanic-track.jpg')

// the film: three frames of the 7.5 s hero (car, x-ray of the driveline, the shaft) on one 16:10 sheet
const frame = (n) => sharp(`${C}blender/renders/full2/f_${n}.png`).resize(1440, 300, { fit: 'cover' }).toBuffer()
await sharp({ create: { width: 1440, height: 900, channels: 3, background: '#000' } })
  .composite([{ input: await frame('0040'), top: 0, left: 0 }, { input: await frame('0110'), top: 300, left: 0 }, { input: await frame('0170'), top: 600, left: 0 }])
  .jpeg(jpg()).toFile('public/case/cardanic-film.jpg')

// the CAD parts: the two close-ups from the configurator review sheet, side by side
const parts = sharp(`${C}tools/cfg-shots/configurator-latest.jpg`)
const half = async (top) => sharp(await parts.clone().extract({ left: 0, top, width: 1100, height: 815 }).toBuffer()).resize(720, 900, { fit: 'cover' }).toBuffer()
await sharp({ create: { width: 1440, height: 900, channels: 3, background: '#0b0b0b' } })
  .composite([{ input: await half(0), top: 0, left: 0 }, { input: await half(815), top: 0, left: 720 }])
  .jpeg(jpg()).toFile('public/case/cardanic-parts.jpg')

// the hero film, small enough to loop on the case page
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${C}site/public/hero/film-1080.mp4`, '-an', '-vf', 'scale=960:-2', '-c:v', 'libx264', '-crf', '29', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'public/media/cardanic.mp4'])
console.log('done')
