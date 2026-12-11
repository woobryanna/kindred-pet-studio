import { portraitPage, productPage, shop, styles, script, inbox, sceneStyles, portraitStyles, portraitPalettes, designerPalette, customPalette, colorFields, printSizes, printFormats, frameChoices } from './ui.js'
import { sunSpot, latteSoftDiagonal, wallRoom, oilKepler, oilEmmy, oilHero, oilChair, oilPersimmon, oilCozySofa, oilFloorWide, oilChairWide, oilModernTall, oilCozyTall, oilCozyDaylight, oilStudioPortrait, oilCozyOrange, oilCozyOrangeTall, oilKeplerOrange, oilPaletteLoop } from './hero.js'

const availableStyles = [...portraitStyles, {label:"Textured Oil", description:"Visible brushstrokes with soft light and layered color"}, {label:"Tonal Realism", description:"Softly blended edges and restrained color"}, {label:"Modernist Color", description:"Matte gouache with simplified shapes and flat color"}]
const stylesAllowed = availableStyles.map(({label}) => label)
const art = {'/kevin-sun-spot.jpg': sunSpot, '/latte-soft-diagonal.jpg': latteSoftDiagonal, '/wall-sofa.jpg': wallRoom, '/kepler-mauve.jpg': oilKepler, '/baby-corn-chair.jpg': oilChair, '/emmy-plaster.jpg': oilEmmy, '/kevin-latte-collection.jpg': oilHero, '/persimmon-sofa.jpg': oilPersimmon, '/cozy-sofa.jpg': oilCozySofa, '/floor-landscape.jpg': oilFloorWide, '/chair-landscape.jpg': oilChairWide, '/modern-sofa-portrait.jpg': oilModernTall, '/cozy-sofa-portrait.jpg': oilCozyTall, '/cozy-sofa-daylight.jpg': oilCozyDaylight, '/studio-portrait-room.jpg': oilStudioPortrait, '/cozy-sofa-burnt-orange.jpg': oilCozyOrange, '/cozy-sofa-burnt-orange-portrait.jpg': oilCozyOrangeTall, '/kepler-cozy-sofa-burnt-orange.jpg': oilKeplerOrange}
const palettes = [...portraitPalettes.map(({label}) => label), designerPalette, customPalette]
const allowedSizes = new Set(Object.values(printSizes).flat().map(([width,height]) => width + 'x' + height))
const types = ['image/jpeg', 'image/png', 'image/webp']
const megabyte = 1024 ** 2
const headers = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin' }
function reply(body, type = 'text/html; charset=utf-8', status = 200) {
  return new Response(body, { status, headers: { ...headers, 'Content-Type': type, 'Cache-Control': 'no-store' } })
}
function cachedAsset(encoded, type) {
  return new Response(Uint8Array.from(atob(encoded), character => character.charCodeAt(0)), {
    headers:{'Content-Type':type,'Cache-Control':'public, max-age=3600'},
  })
}
function json(body, status = 200) {
  return reply(JSON.stringify(body), 'application/json', status)
}
async function isPhoto(file) {
  if (!(file instanceof File) || !types.includes(file.type) || file.size < 12 || file.size > 5 * megabyte) return false
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  return file.type === 'image/jpeg' ? b[0] === 255 && b[1] === 216 && b[2] === 255
    : file.type === 'image/png' ? [137,80,78,71,13,10,26,10].every((value, i) => b[i] === value)
    : String.fromCharCode(...b.slice(0,4)) === 'RIFF' && String.fromCharCode(...b.slice(8,12)) === 'WEBP'
}
async function generatePortrait(key, fields, customColors, photos) {
  const style = availableStyles.find(option => option.label === fields.style)
  const preset = portraitPalettes.find(option => option.label === fields.palette)
  const colors = customColors.length ? customColors.join(', ')
    : (fields.palette === designerPalette || preset?.label === 'Artist’s Choice') ? 'Choose a cohesive palette that suits the pets'
    : preset?.palette
  const data = new FormData()
  data.set('model', 'gpt-image-2.5-flare')
  data.set('quality', 'medium')
  const [width,height] = (fields.printSize || (fields.orientation === 'Portrait' ? '2x3' : '3x2')).split('x').map(Number)
  data.set('size', width === height ? '1024x1024' : width > height ? '1536x1024' : '1024x1536')
  data.set('output_format', 'jpeg')
  data.set('prompt', [
    'Create one fine-art pet portrait from the reference photos. Keep each pet recognizable and preserve their individual fur markings, colors, eyes, and proportions. Multiple photos may show the same pet. Include each named pet once if distinguishable. Pose the pets naturally and comfortably in their surroundings. Apply palette choices to the setting and accents while preserving the animals’ natural colors. Fill the image with the artwork, without a frame, product mockup, lettering, or signature.',
    'Compose for a width-to-height ratio of ' + width + ':' + height + '. Leave enough room around the pets for the final crop.',
    'Pet names: ' + fields.pet,
    'Art style: ' + style.label + ' — ' + style.description,
    style.direction || '',
    'Palette: ' + colors,
    'Optional composition details: ' + fields.notes,
  ].join('\n'))
  photos.forEach(photo => data.append('image[]', photo))
  const response = await fetch('https://api.openai.com/v1/images/edits', {
    method: 'POST',
    headers: {Authorization:'Bearer ' + key},
    body: data,
    signal: AbortSignal.timeout(120_000),
  })
  if (!response.ok) {
    console.error('Portrait generation provider returned', response.status)
    const {error} = await response.json().catch(() => ({}))
    if (error?.type === 'insufficient_quota' || error?.code === 'credit_balance_exhausted') {
      return {error:'Instant generation is paused because the studio has no API credits. Choose Send portrait request to save your photos and choices.', status:503}
    }
    if (response.status === 429) {
      return {error:'The image service is busy. Try again in a minute, or choose Send portrait request.', status:503}
    }
    return {}
  }
  const encoded = (await response.json()).data?.[0]?.b64_json
  return {portrait:encoded ? Uint8Array.from(atob(encoded), char => char.charCodeAt(0)) : null}
}

async function submit(req, env, generate) {
  if (req.headers.get('Origin') !== new URL(req.url).origin) return json({error:'Reload the page and try again.'}, 403)
  const contentType = req.headers.get('Content-Type')
  if (!contentType?.startsWith('multipart/form-data;')) return json({error:'Choose a photo and try again.'}, 415)
  const reader = req.body?.getReader()
  if (!reader) return json({error:'The request is empty.'}, 400)
  const chunks = []
  let size = 0
  while (true) {
    const {value, done} = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > 16 * megabyte) {
      await reader.cancel()
      return json({error:'Upload up to 3 photos, 5 MB each.'}, 413)
    }
    chunks.push(value)
  }
  // Blob MIME types are lowercased, but multipart boundary values are case-sensitive.
  const upload = new Blob(chunks)
  let form
  try {
    form = await new Response(upload, {headers:{'Content-Type':contentType}}).formData()
  } catch {
    return json({error:'The photo upload could not be read. Choose the photos again and retry.'}, 400)
  }
  const fields = Object.fromEntries(['pet','email','orientation','style','palette','notes','printSize','printFormat','frame'].map(key => [key, String(form.get(key) ?? '').trim()]))
  if (fields.style.includes('|')) {
    const [orientation, style, ...extra] = fields.style.split('|')
    if (extra.length || !['Landscape','Portrait'].includes(orientation) || !sceneStyles.some(option => option.label === style)) return json({error:'Choose a style and orientation from the list.'}, 400)
    fields.orientation = orientation
    fields.style = style
  }
  if (!fields.pet || fields.pet.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || fields.email.length > 254 ||
      !stylesAllowed.includes(fields.style) || !palettes.includes(fields.palette) || fields.notes.length > 1000) {
    return json({error:'Check your pet’s name, email, style and palette.'}, 400)
  }
  const customColors = fields.palette === customPalette
    ? colorFields.map(name => String(form.get(name) ?? '').trim()).filter(Boolean)
    : []
  if (fields.palette === customPalette && (!customColors.length || customColors.some(color => color.length > 60))) {
    return json({error:'Enter one to three colors for your custom palette.'}, 400)
  }
  if (fields.orientation && !['Landscape','Portrait'].includes(fields.orientation)) return json({error:'Choose Landscape or Portrait.'}, 400)
  if (fields.printSize && !allowedSizes.has(fields.printSize)) return json({error:'Choose a print size from the list.'}, 400)
  if (fields.orientation && fields.printSize) {
    const [width,height] = fields.printSize.split('x').map(Number)
    if (width === height || (width > height) !== (fields.orientation === 'Landscape')) return json({error:'Choose a size that matches your orientation.'}, 400)
  }
  if ((fields.printFormat && !printFormats.includes(fields.printFormat)) || (fields.frame && !frameChoices.includes(fields.frame))) {
    return json({error:'Choose a format and frame from the available options.'}, 400)
  }
  const photos = form.getAll('photos')
  if (!photos.length || photos.length > 3 || !(await Promise.all(photos.map(isPhoto))).every(Boolean)) {
    return json({error:'Choose 1–3 JPG, PNG or WebP photos, up to 5 MB each.'}, 400)
  }
  let portrait
  if (generate) {
    if (!env.OPENAI_API_KEY) return json({error:'Instant generation is temporarily unavailable. You can still send a portrait request.'}, 503)
    try {
      const generation = await generatePortrait(env.OPENAI_API_KEY, fields, customColors, photos)
      if (generation.error) return json({error:generation.error}, generation.status)
      portrait = generation.portrait
    } catch (error) {
      console.error('Portrait generation failed', error.name)
    }
    if (!portrait) return json({error:'Your portrait couldn’t be generated. Try again or send a portrait request instead.'}, 502)
  }
  const id = crypto.randomUUID()
  const date = new Date().toISOString()
  const stored = new FormData()
  stored.set('details', JSON.stringify({...fields, customColors, id, date, count: photos.length}))
  photos.forEach(photo => stored.append('photos', photo))
  if (portrait) stored.set('portrait', new File([portrait], 'portrait.jpg', {type:'image/jpeg'}))
  const data = new Response(stored)
  await env.BUCKET.put('requests/' + id, await data.arrayBuffer(), {httpMetadata:{contentType:data.headers.get('Content-Type')}, customMetadata:{pet:fields.pet, date}})
  return portrait ? reply(portrait, 'image/jpeg', 201) : json({id}, 201)
}
function isOwner(req, env) {
  return Boolean(req.headers.get('oai-authenticated-user-id')) &&
    req.headers.get('oai-authenticated-user-email')?.toLowerCase() === env.STUDIO_OWNER_EMAIL?.toLowerCase()
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url)
    const path = url.pathname
    try {
      if (req.method === 'GET' && path === '/') return reply(portraitPage(url.searchParams.get('style')))
      if (req.method === 'GET' && path === '/shop') return reply(shop)
      if (req.method === 'GET' && path.startsWith('/shop/')) {
        const product = productPage(path.replace(/\/$/, ''))
        if (product) return reply(product)
      }
      if (req.method === 'GET' && path === '/style.css') return reply(styles, 'text/css')
      if (req.method === 'GET' && path === '/app.js') return reply(script, 'text/javascript')
      if (req.method === 'GET' && path === '/kevin-latte-burnt-orange-loop.gif') return cachedAsset(oilPaletteLoop, 'image/gif')
      if (req.method === 'GET' && Object.hasOwn(art, path)) return cachedAsset(art[path], 'image/jpeg')
      if (req.method === 'POST' && ['/api/requests', '/api/portraits'].includes(path)) return await submit(req, env, path === '/api/portraits')
      if (path === '/studio' || path.startsWith('/api/studio/')) {
        if (!isOwner(req, env)) {
          if (path === '/studio' && !req.headers.get('oai-authenticated-user-id')) return Response.redirect(new URL('/signin-with-chatgpt?return_to=%2Fstudio', url), 302)
          return reply('Studio access is restricted.', 'text/plain', 403)
        }
        if (req.method !== 'GET') return reply('Method not allowed', 'text/plain', 405)
        if (path === '/studio') return reply(inbox)
        if (path === '/api/studio/list') {
          const objects = await env.BUCKET.list({prefix:'requests/', limit:50, include:['customMetadata'], cursor:url.searchParams.get('cursor') || undefined})
          return json({items:objects.objects.map(item => ({id:item.key.split('/')[1], ...item.customMetadata})).sort((a,b) => b.date.localeCompare(a.date)), next:objects.truncated ? objects.cursor : null})
        }
        const match = path.match(/^\/api\/studio\/([a-f0-9-]{36})(?:\/([0-2]|portrait))?$/)
        if (match) {
          const object = await env.BUCKET.get('requests/' + match[1])
          if (!object) return json({error:'Request not found.'},404)
          const form = await new Response(object.body, {headers:{'Content-Type':object.httpMetadata.contentType}}).formData()
          if (match[2] === undefined) return json({...JSON.parse(form.get('details')), hasPortrait:form.has('portrait')})
          const file = match[2] === 'portrait' ? form.get('portrait') : form.getAll('photos')[Number(match[2])]
          if (file) return reply(file, file.type)
        }
      }
      return reply('Page not found', 'text/plain', 404)
    } catch (error) {
      console.error(error.name)
      return json({error:'Something went wrong. Please try again.'}, 500)
    }
  }
}
