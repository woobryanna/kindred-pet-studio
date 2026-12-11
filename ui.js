export const sceneStyles = [
  {
    "label": "Cozy Sofa",
    "preview": {
      "landscape": "/cozy-sofa-burnt-orange.jpg",
      "portrait": "/cozy-sofa-burnt-orange-portrait.jpg"
    },
    "description": "Soft daylight and rich oil texture",
    "direction": "Paint a closely cropped cozy sofa that extends beyond the frame, with layered oil impasto, daylight and an understated throw on the seat. Keep the floor out of view."
  },
  {
    "label": "Modern Sofa",
    "preview": {
      "landscape": "/persimmon-sofa.jpg",
      "portrait": "/modern-sofa-portrait.jpg"
    },
    "description": "Clean lines and soft daylight",
    "direction": "Paint a long, low contemporary sofa extending out of the frame, with one softly squared arm visible, in daylight with visible oil brushwork."
  },
  {
    "label": "Chair",
    "preview": {
      "landscape": "/chair-landscape.jpg",
      "portrait": "/baby-corn-chair.jpg"
    },
    "description": "A favorite armchair",
    "direction": "Paint the pet in an upholstered armchair in warm side light."
  },
  {
    "label": "Studio",
    "description": "A painted backdrop with soft directional light",
    "preview": {
      "landscape": "/kepler-mauve.jpg",
      "portrait": "/studio-portrait-room.jpg"
    },
    "direction": "Create a contemporary oil portrait on a simple painted studio backdrop, softly blended with side light and a subtle grounded shadow. Let the selected palette guide the backdrop color."
  },
  {
    "label": "Floor",
    "preview": {
      "landscape": "/floor-landscape.jpg",
      "portrait": "/emmy-plaster.jpg"
    },
    "description": "Soft daylight at floor level",
    "direction": "Paint the pet on a floor with a softly textured wall and natural contact shadows."
  }
]
export const portraitStyles = [
  ...sceneStyles,
  {"label":"Sofa","description":"Lounge on an upholstered sofa","direction":"Pose the pet naturally on a sofa in clear window light with contemporary oil brushwork."},
  {"label":"Chair","description":"Curl up in an armchair","direction":"Pose the pet naturally on an upholstered armchair in warm side light with contemporary oil brushwork."},
  {"label":"Floor Landscape","description":"A wide, floor-level portrait","direction":"Create a horizontal oil portrait of the pet resting on the floor with a softly painted wall and natural contact shadows."},
  {"label":"Floor Portrait","description":"An upright, floor-level portrait","direction":"Create a vertical oil portrait of the pet seated or naturally resting on the floor, with a textured plaster wall and soft architectural light."},
  { label: 'Sun Spot', description: 'Bold shapes and matte print texture', direction: 'Make a midcentury pet print with a relaxed pose, simple color blocks, a broad sun arc, softly modeled fur, and matte print grain.', colors: ['#f5dfb0','#8c872e','#bc5c2d'], palette: 'Cream, olive, rust' },
  { label: 'Sunlit Oil', description: 'Loose impressionist brushwork and color from the garden', direction: 'Compose like a hand-painted impressionist fine-art print. Use broken color, soft asymmetrical shapes, and clearly visible brush marks. Set a candid, relaxed pet in natural daylight with breathing room. Render the face with recognizable details while letting edges and background dissolve into painterly brushwork.', colors: ['#ebdcc8','#819879','#aea9c7'], palette: 'Apricot, leafy sage, soft lilac' },
  { label: 'Botanical Gouache', description: 'Matte paint, visible paper grain, and hand-painted greenery', direction: 'Create an original matte gouache and pencil print on visibly textured paper. Use hand-painted ferns, flowers and foliage to frame the recognizable pets, with organic brush edges and deliberate open space. Preserve natural body proportions and do not use cartoon outlines.', colors: ['#e9e1ce','#7d9271','#8193ae'], palette: 'Parchment, sage, cornflower' },
  { label: 'Fine Art Photography', description: 'Natural window light and soft, true-to-life detail', direction: 'Create a photographic-style portrait with natural window light, lifelike fur and eyes, and an uncluttered home setting. Keep a candid relaxed pose, soft background depth, and controlled neutral highlights.', colors: ['#b68d64','#cbbba6','#f2e5d2'], palette: 'Warm wood, oatmeal, linen' },
]
export const portraitPalettes = [
  { label: 'Garden Light', colors: ['#e9e1ce','#7d9271','#8193ae'], palette: 'Parchment, sage, cornflower' },
  { label: 'Soft White', colors: ['#f4eee2','#e7dece','#b8ad9b'], palette: 'Warm white, ivory, pale stone' },
  { label: 'Cozy Interior', colors: ['#394233','#733b35','#e8d7b9'], palette: 'Forest green, burgundy, cream' },
  { label: 'Golden Hour', colors: ['#c99445','#a1563f','#ecd7ad'], palette: 'Honey gold, terracotta, cream' },
  { label: 'Blue Hour', colors: ['#627b93','#323954','#acbfce'], palette: 'Slate blue, indigo, misty blue' },
  { label: 'Artist’s Choice', colors: ['#493829','#9a836e','#eddec8'], palette: 'Example in walnut, taupe, and ivory', description: 'Let the artist choose the colors.' },
]
export const designerPalette = 'Designer’s Choice'
export const customPalette = 'Custom Palette'
export const colorFields = ['color1', 'color2', 'color3']
export const printFormats = ['Digital file', 'Fine-art print', 'Canvas']
const frameFinishes = [
  {label: 'Unframed', finish: 'unframed'},
  {label: 'Walnut', finish: 'walnut'},
  {label: 'Black', finish: 'black'},
  {label: 'Natural oak', finish: 'oak'},
]
export const frameChoices = frameFinishes.map(({label}) => label)
const frameOptions = (image) => frameFinishes.map(({label, finish}) =>
  '<label class="choice frame-choice"><input type="radio" name="frame" value="' + label + '">' +
  '<span class="option"><span class="frame-sample"><img class="frame-' + finish + '" src="' + image + '" alt="" loading="lazy"></span>' +
  '<span class="art-caption"><strong>' + label + '</strong></span></span></label>'
).join('')
const portraitSizes = [[5,7],[8,10],[9,12],[11,14],[12,16],[16,20],[18,24],[20,24],[20,30],[24,30],[24,36],[30,40],[32,48],[36,48],[40,60],[48,72]]
export const printSizes = {
  Portrait: portraitSizes,
  Landscape: portraitSizes.map(([width,height]) => [height,width]),
  Square: [8,12,16,20,24,30,36,48].map(edge => [edge,edge]),
  Panoramic: [[24,12],[36,18],[48,27],[60,30],[64,36],[72,36]],
}
const standardSizes = new Set([8,11,12,16,18,24])
const extraLargeSizes = new Set([32,40,48])
const sizeOptions = (selectedOrientation) => (selectedOrientation ? [selectedOrientation] : ['Portrait','Landscape']).flatMap(orientation =>
  [['Standard',standardSizes],['XL',extraLargeSizes]].map(([group,allowed]) =>
    '<optgroup label="' + orientation + ' · ' + group + '" data-orientation="' + orientation + '">' +
    printSizes[orientation].filter(([width,height]) => allowed.has(Math.min(width,height)) && (
      group === 'XL' || !['20x24','24x20','24x30','30x24'].includes(width + 'x' + height)
    )).map(([width,height]) => '<option value="' + width + 'x' + height + '">' + width + ' × ' + height + ' in</option>').join('') + '</optgroup>'
  )
).join('')
const artChoices = (name, entries, required = true) => entries.map(({label, description, colors, palette, preview, value = label}) =>
  '<label class="choice art-choice"><input type="radio" name="' + name + '" value="' + value + '"' + (required ? ' required' : '') + '>' +
  '<span class="option">' + (preview ? '<img class="style-preview" src="' + preview + '" alt="" loading="lazy">' : '') +
  '<span class="art-caption"><strong>' + label + '</strong>' + (description ? '<small>' + description + '</small>' : '') +
  (colors ? '<span class="art-palette"><span class="swatches" aria-hidden="true">' + colors.map(color => '<i style="background:' + color + '"></i>').join('') + '</span><small>' + palette + '</small></span>' : '') + '</span></span>' + (preview ? '<span class="style-preview-zoom" aria-hidden="true"><img src="' + preview + '" alt="" loading="lazy"></span>' : '') + '</label>').join('')
const shell = (title, content) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} · Kindred Pet Studio</title><link rel="stylesheet" href="/style.css"><header class="top"><a class="brand" href="/">Kindred <small>Pet Studio</small></a><nav aria-label="Main navigation">${title === 'Studio inbox' ? '<a href="/">Portrait form</a>' : '<a href="/shop">Shop All</a><a class="header-portrait-cta" href="/#request">Start a portrait</a>'}</nav></header>${content}<footer>Kindred Pet Studio <a href="/studio">Studio inbox</a></footer><script src="/app.js" defer></script></html>`

const productPath = (label, orientation) =>
  '/shop/' + label.toLowerCase().replaceAll(' ', '-') + '/' + orientation.toLowerCase()

const requestForm = (listing) => `<form id="request-form" method="post" action="/api/requests" enctype="multipart/form-data">
${listing ? '<input type="hidden" name="style" value="' + listing.value + '">' : `<fieldset id="art-style"><legend>Style and orientation</legend><div class="style-orientation" data-orientation="portrait"><h3>Portrait</h3><div class="choices">${artChoices('style', sceneStyles.map(style => ({...style, value: 'Portrait|' + style.label, preview: style.preview.portrait}))) }</div></div><div class="style-orientation" data-orientation="landscape"><h3>Landscape</h3><div class="choices">${artChoices('style', sceneStyles.map(style => ({...style, value: 'Landscape|' + style.label, preview: style.preview.landscape}))) }</div></div></fieldset>`}
<fieldset id="color-palette"><legend>Color palette</legend><div class="choices palettes">${artChoices('palette', [{label:designerPalette, description:'Let the designer choose colors for your portrait.'}, {label:'Choose your own colors', value:customPalette, description:'Enter one to three colors.'}])}</div>
<div id="custom-colors" class="fields" hidden><p class="hint" id="custom-color-help">Use color names or hex codes.</p><div class="columns color-columns">${colorFields.map((name, i) => '<label>Color ' + (i + 1) + '<input name="' + name + '" maxlength="60" placeholder="' + ['e.g. sage green','e.g. dusty rose','e.g. #F4E3CA'][i] + '" aria-describedby="custom-color-help" disabled></label>').join('')}</div></div>
</fieldset>
<fieldset id="print-format-step" class="fields"><legend id="portrait-format-label">Format</legend><div class="choices format-choices">${artChoices('printFormat', printFormats.map(label => ({label})), false)}</div></fieldset>
<fieldset id="print-size-guide" class="fields"><legend>Print size</legend><p class="hint" id="size-help">Dimensions are in inches, width × height.</p>
<label for="print-size">Preferred size</label><select id="print-size" name="printSize" aria-describedby="size-help"><option value="">Select size</option>${sizeOptions(listing?.orientation)}</select>
</fieldset>
<fieldset id="frame-preference" class="fields"><legend id="portrait-frame-label">Frame preference</legend><div class="choices frame-choices">${frameOptions(listing?.image ?? "/cozy-sofa-daylight.jpg")}</div></fieldset>
<fieldset id="reference-photos"><legend>Reference photos</legend><p id="photo-hint" class="hint">Add 1–3 clear photos. JPG, PNG or WebP, up to 5 MB each.</p><label class="drop"><span aria-hidden="true">＋</span><strong>Choose photos</strong><input type="file" name="photos" multiple accept="image/jpeg,image/png,image/webp" required aria-describedby="photo-hint"></label><div id="previews" class="previews"></div></fieldset>
<fieldset class="fields" id="request-details"><legend>The details</legend><div class="columns"><label>Pet name(s)<input name="pet" required maxlength="80" placeholder="e.g. Pepper & Olive"></label><label>Your email<input type="email" name="email" required maxlength="254" autocomplete="email" placeholder="you@example.com"></label></div><label>Anything we should know? <small>(optional)</small><textarea name="notes" maxlength="1000" rows="3" placeholder="A favorite couch, a special collar, or how you’d like two pets arranged…"></textarea></label></fieldset>
<div class="form-actions"><button class="button" type="submit">Send portrait request</button><button class="button secondary" type="submit" value="generate">Try instant preview</button></div><p class="hint">Instant previews use OpenAI and are available when the studio has API credits.</p><p id="form-status" class="status" role="status" tabindex="-1"></p>
<section id="portrait-result" class="portrait-result" aria-labelledby="portrait-title" hidden>
<h3 id="portrait-title" tabindex="-1">Your portrait</h3><img id="generated-portrait" alt=""><a class="button" id="download-portrait" download="my-pet-portrait.jpg">Download portrait</a>
</section></form>`

export const page = shell('Custom pet portraits', `<main><section class="hero"><div class="intro"><p class="eyebrow">CUSTOM PET PORTRAITS</p><h1>They’re family.<br><em>Frame them.</em></h1><p class="lede">A favorite photo, made into art for your home. Choose a style and make it your own.</p><div class="form-actions"><a class="button" href="#request">Start a portrait</a><a class="button secondary" href="/shop">Shop All</a></div></div><figure class="hero-oil"><a class="hero-oil-frame product-photo-link hero-palette-art" href="${productPath('Cozy Sofa', 'Landscape')}" aria-label="View Cozy Sofa · Landscape product details"><picture><source media="(prefers-reduced-motion: no-preference)" srcset="/kevin-latte-burnt-orange-loop.gif"><img src="/cozy-sofa-burnt-orange.jpg" width="1672" height="941" fetchpriority="high" alt="Kevin and Latte on a green sofa as the wall changes between burnt orange and warm cream"></picture></a><figcaption>Cozy Sofa · Kevin &amp; Latte</figcaption></figure></section>
<section class="oil-examples" aria-labelledby="oil-examples-title"><h2 id="oil-examples-title">Portrait examples</h2><div class="oil-example-grid">
<div class="oil-example-row"><figure><a class="hero-oil-frame product-photo-link" href="${productPath('Floor', 'Portrait')}" aria-label="View Floor · Portrait product details"><img src="/emmy-plaster.jpg" width="1122" height="1402" loading="lazy" alt="Oil portrait of Emmy in soft window light against a warm plaster wall"></a><figcaption>Floor · Emmy</figcaption></figure>
<figure><a class="hero-oil-frame product-photo-link" href="${productPath('Studio', 'Landscape')}" aria-label="View Studio · Landscape product details"><img src="/kepler-mauve.jpg" width="1536" height="1024" loading="lazy" alt="Oil portrait of Kepler reclining against a dusty mauve background"></a><figcaption>Studio · Kepler</figcaption></figure></div>
<div class="oil-example-row"><figure><a class="hero-oil-frame product-photo-link" href="${productPath('Modern Sofa', 'Landscape')}" aria-label="View Modern Sofa · Landscape product details"><img src="/persimmon-sofa.jpg" width="1536" height="1024" loading="lazy" alt="Oil portrait of Persimmon resting on a modern taupe sofa"></a><figcaption>Modern Sofa · Persimmon</figcaption></figure>
<figure><a class="hero-oil-frame product-photo-link" href="${productPath('Chair', 'Portrait')}" aria-label="View Chair · Portrait product details"><img src="/baby-corn-chair.jpg" width="1122" height="1402" loading="lazy" alt="Oil portrait of Baby Corn curled up in an ochre armchair"></a><figcaption>Chair · Baby Corn</figcaption></figure></div>
</div></section>
<section id="request" class="request"><div class="request-layout"><aside class="form-intro"><h2>Make it yours.</h2><p>Choose the look, size, and finish you have in mind.</p><nav class="request-nav" aria-label="Portrait request sections"><a href="#art-style">Style and orientation</a><a href="#color-palette">Color palette</a><a href="#print-format-step">Format</a><a href="#print-size-guide">Print size</a><a href="#frame-preference">Frame preference</a><a href="#reference-photos">Reference photos</a><a href="#request-details">Contact details</a></nav></aside>
${requestForm()}</div></section></main>`)

const shopListings = ['Portrait', 'Landscape'].flatMap(orientation => sceneStyles.map(style => ({
  ...style,
  orientation,
  value: orientation + '|' + style.label,
  image: style.preview[orientation.toLowerCase()],
  path: productPath(style.label, orientation)
})))

export const shop = shell('Shop All', `<main class="shop"><h1>Shop All</h1>
<div class="shop-grid">${shopListings.map(({label, orientation, path, image}) =>
  '<a class="shop-listing" href="' + path + '">' +
  '<div class="shop-art" data-orientation="' + orientation.toLowerCase() + '"><img src="' + image + '" alt="" loading="lazy"></div>' +
  '<h2>' + label + ' · ' + orientation + '</h2><span>View details</span></a>').join('')}</div></main>`)

export function productPage(path) {
  const listing = shopListings.find(item => item.path === path)
  if (!listing) return null

  const {label, orientation, image, description} = listing
  const orientationLinks = shopListings.filter(item => item.label === label).map(item =>
    `<a class="button secondary" href="${item.path}"${item === listing ? ' aria-current="page"' : ''}>${item.orientation}</a>`
  ).join('')
  return shell(label + ' · ' + orientation, `<main class="shop product">
<a class="product-back" href="/shop">Back to Shop All</a>
<div class="product-layout">
  <div class="product-gallery">
  <figure class="product-art">
    <img src="${image}" alt="${label} custom pet portrait example in ${orientation.toLowerCase()} orientation" fetchpriority="high">
  </figure>
  ${label === "Cozy Sofa" && orientation === "Portrait" ? "<figure class=\"product-color-example\"><img src=\"/kepler-cozy-sofa-burnt-orange.jpg\" width=\"1024\" height=\"1536\" alt=\"Kepler on a moss-green sofa with a cream throw and burnt-orange wall\" loading=\"lazy\"><figcaption>Custom colors · Kepler<br>Burnt orange, green, and cream</figcaption></figure>" : ""}
  </div>
  <div class="product-details">
    <h1>${label}</h1>
    <nav class="product-orientations" aria-label="Orientation">
      <span>Orientation</span>
      <div class="form-actions">${orientationLinks}</div>
    </nav>
    <p class="product-description">${description}.</p>
    ${requestForm(listing)}
  </div>
</div></main>`)
}

export function portraitPage(selected) {
  const listing = shopListings.find(({value}) => value === selected)
  if (!listing) return page
  const radio = 'name="style" value="' + listing.value + '"'
  return page.replace(radio, radio + ' checked')
}

export const inbox = shell('Studio inbox', `<main class="studio"><h1>Studio inbox</h1><p>Open a request to see the portrait brief and download reference photos.</p><p id="inbox-status" role="status"></p><ul id="requests"></ul><button id="more" class="button" hidden>Load more</button><section id="detail" tabindex="-1"></section></main>`)

export const styles = `
:root{--paper:#fcfcf9;--ink:#22342b;--green:#365d4d;--muted:#4d5c53;--line:#dbe4dc;--mist:#eef4ef;--display:"Instrument Serif",Georgia,serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:1rem/1.55 system-ui,-apple-system,sans-serif}
a{color:inherit;text-underline-offset:.22em}button,input,select,textarea{font:inherit}button{cursor:pointer}button:disabled{cursor:wait;opacity:.6}
:focus-visible{outline:2px solid var(--green);outline-offset:4px}[hidden]{display:none!important}
.top,footer{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1.05rem max(4vw,1.15rem);background:#fff;border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:baseline;gap:.55rem;text-decoration:none;font:400 2.25rem/.9 var(--display)}
.brand small{font:650 .68rem/1 system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}
.top nav{display:flex;align-items:center;gap:clamp(.8rem,2.5vw,2.25rem);font-size:.9rem}
.top nav a{text-decoration:none}.top nav a:hover{text-decoration:underline}.top nav a:last-child{font-weight:650}
footer{border-top:1px solid var(--line);border-bottom:0;color:var(--muted);font-size:.875rem}
h1,h2,h3{font-family:var(--display);font-weight:400;letter-spacing:-.025em;line-height:.98;margin:0}
h1{font-size:clamp(4rem,7.1vw,7.25rem)}h2{font-size:clamp(2.9rem,5vw,5rem)}h3{font-size:1.8rem}
.hero{display:grid;grid-template-columns:minmax(0,.84fr) minmax(0,1.16fr);align-items:center;gap:clamp(1.4rem,4vw,5rem);max-width:1520px;margin:auto;padding:clamp(1.5rem,4vw,4rem) max(4vw,1.15rem) clamp(2rem,4vw,4.5rem)}
.hero .intro{padding-block:1rem}.hero h1 em{color:var(--green);font-weight:400}.eyebrow{font-size:.74rem;font-weight:700;letter-spacing:.17em;color:var(--green);margin:0 0 1.1rem}.lede{font-size:1.05rem;color:var(--muted);max-width:31ch;margin:1.2rem 0 1.45rem}
.hero figure{margin:0}.hero img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;background:var(--mist)}
.shop{max-width:1330px;margin:auto;padding:clamp(1.4rem,4vw,3rem) max(4vw,1.15rem) 4rem}.shop h1{margin:0 0 1.5rem}.shop-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(.8rem,2.5vw,2rem)}.shop-listing{text-decoration:none;display:grid;align-content:start;gap:.4rem}.shop-art{aspect-ratio:3/2;background:#f2f0ed;overflow:hidden}.shop-art[data-orientation="portrait"]{aspect-ratio:4/5}.shop-art img{display:block;width:100%;height:100%;object-fit:cover}.shop-listing h2{font:inherit;font-weight:650;margin:0}.shop-listing span{font-size:.875rem;text-decoration:underline}.shop-listing:hover h2{text-decoration:underline}@media(max-width:680px){.shop-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.top:has(.header-portrait-cta) nav{gap:.45rem}.top:has(.header-portrait-cta) nav a{font-size:.8rem}}@media(max-width:360px){.top:has(.header-portrait-cta) .brand{font-size:1.5rem}}
.hero-oil{width:100%;max-width:53rem;justify-self:center}.hero-oil-frame{padding:clamp(5px,1vw,12px);background:#51392d;border:1px solid #312016;box-shadow:inset 1px 1px 0 #8b6a51,inset -2px -2px 0 #332117,0 6px 18px #281e1626}.hero .hero-oil img{aspect-ratio:1672/941;object-fit:contain}.oil-examples{max-width:1520px;margin:auto;padding:clamp(1.5rem,4vw,3rem) max(4vw,1.15rem);border-top:1px solid var(--line)}.oil-examples h2{margin:0 0 1.25rem}.oil-example-grid{display:grid;gap:clamp(1rem,3vw,2.5rem)}
.product-photo-link{display:block}.product-photo-link:hover img{opacity:.94}
.oil-example-row{--art-gap:clamp(.55rem,1.6vw,1.4rem);--frame-edge:calc(clamp(5px,1vw,12px) + 1px);display:grid;grid-template-columns:minmax(0,8fr) minmax(0,15fr);gap:var(--art-gap);align-items:start;container-type:inline-size}
.oil-example-row:nth-child(2){grid-template-columns:minmax(0,15fr) minmax(0,8fr)}
.oil-examples figure{margin:0;min-width:0}
.oil-examples img{display:block;width:100%;height:auto}
@media(min-width:521px){.oil-example-row .hero-oil-frame{height:calc((100cqw - var(--art-gap) - 4 * var(--frame-edge)) / 2.3 + 2 * var(--frame-edge));box-sizing:border-box}.oil-example-row img{height:100%;object-fit:contain}}
@media(max-width:520px){.oil-example-row,.oil-example-row:nth-child(2){grid-template-columns:minmax(0,1fr);gap:1.25rem}}
.oil-examples figcaption{margin-top:.5rem}.hero figcaption{margin-top:.48rem;color:var(--muted);font-size:.82rem}
.form-actions{display:flex;align-items:center;gap:.65rem 1rem;flex-wrap:wrap}
.button{display:inline-block;background:var(--green);color:#fff;border:1px solid var(--green);padding:.7rem 1.05rem;text-decoration:none;font-size:.9rem;font-weight:650;line-height:1.45;border-radius:2px}
.button:hover{background:#284b3d}.button.secondary{color:var(--ink);background:#fff;border-color:#c5d3c9}.button.secondary:hover{background:var(--mist)}
.gallery-link,.look-link{font-size:.9rem;font-weight:550}
.gallery{max-width:1520px;margin:auto;border-top:1px solid var(--line);padding:clamp(2.6rem,5.4vw,5.5rem) max(4vw,1.15rem)}
.gallery-heading{display:flex;justify-content:space-between;align-items:end;gap:1rem;flex-wrap:wrap;margin-bottom:1.2rem}
.gallery-heading p,.form-intro p{color:var(--muted);margin:.7rem 0 0;max-width:39ch}
.gallery-filters{display:flex;gap:1rem;flex-wrap:wrap}.gallery-filters button{color:var(--muted);background:none;border:0;border-bottom:1px solid transparent;padding:.32rem 0;font-size:.88rem}
.gallery-filters button[aria-pressed=true]{color:var(--ink);font-weight:650;border-bottom-color:var(--green)}
.gallery-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(1rem,2vw,2rem);row-gap:1.8rem}
.portrait-card{min-width:0}.portrait-art{display:block;background:var(--mist);border:0;width:100%;padding:0;cursor:zoom-in}
.portrait-art img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}.portrait-art img[src="/latte-cozy.jpg"]{object-position:center 33%}
.portrait-art:hover img{opacity:.92}.portrait-caption{display:flex;justify-content:space-between;align-items:baseline;gap:.35rem .65rem;flex-wrap:wrap;border-bottom:1px solid var(--line);padding:.65rem 0 .6rem}.portrait-caption p{margin:.24rem 0 0;color:var(--muted);font-size:.84rem}
.request{padding:clamp(2.6rem,6vw,6rem) max(4vw,1.15rem);border-bottom:1px solid var(--line)}.request-layout{max-width:1280px;margin:auto;display:grid;grid-template-columns:minmax(0,.58fr) minmax(0,1.42fr);gap:clamp(1.5rem,6vw,7rem);align-items:start}
.form-intro{position:sticky;top:1.25rem}.request-nav{display:grid;max-width:16rem;margin-top:1.45rem}.request-nav a{font-size:.9rem;padding:.55rem 0;text-decoration:none;border-top:1px solid var(--line)}.request-nav a:hover{text-decoration:underline}
#chosen-look{color:var(--green);font-weight:650;font-size:.9rem}
#request-form{min-width:0;display:grid;gap:1rem}fieldset{margin:0;min-width:0;border:1px solid var(--line);padding:.75rem clamp(.7rem,2vw,1.3rem) 1.15rem;scroll-margin-top:1rem}
legend{font:1.65rem/1.05 var(--display);padding:0 .45rem;margin-left:-.45rem}.hint,small{color:var(--muted);font-size:.86rem}.hint{margin:0 0 .7rem}
.choices,.columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.65rem}#art-style .choices{grid-template-columns:repeat(2,minmax(0,1fr))}.choice{display:grid;position:relative;cursor:pointer}.choice input{position:absolute;opacity:0}
.option{border:1px solid var(--line);background:#fff;display:grid;align-content:start;padding:.65rem}.art-choice .option{padding:0;overflow:hidden}.style-orientation h3{font-size:1rem;margin:0 0 .55rem}.style-orientation+.style-orientation{margin-top:1.1rem}.art-choice img.style-preview{height:auto;aspect-ratio:3/2;object-fit:cover;background:#f4f2ee}.style-orientation[data-orientation="portrait"] img.style-preview{aspect-ratio:4/5}.art-choice img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;background:var(--mist)}
.style-preview-zoom{display:none;position:absolute;z-index:4;left:50%;top:calc(100% + .3rem);translate:-50% 0;width:min(19rem,40vw);padding:.35rem;background:#fff;border:1px solid var(--line);box-shadow:0 10px 25px #0003;pointer-events:none}
.style-preview-zoom img{height:auto;aspect-ratio:auto;max-height:34vh;object-fit:contain;background:#f4f2ee}
@media (hover:hover) and (pointer:fine){.art-choice:not(.preview-dismissed):hover>.style-preview-zoom{display:block}.art-choice:hover{z-index:3}}
@media(min-width:651px){.art-choice:not(.preview-dismissed):has(input:focus-visible)>.style-preview-zoom{display:block}.art-choice:has(input:focus-visible){z-index:4}}
.choice input:checked+.option{border-color:var(--green);background:var(--mist);outline:1px solid var(--green)}.choice input:focus-visible+.option{outline:2px solid var(--green);outline-offset:3px}
.art-caption{display:grid;padding:.55rem .65rem;gap:.16rem}.art-caption strong,.custom-choice strong{font-size:.94rem}.choice input:checked+.option strong::after{content:" ✓"}
.art-palette{display:grid;gap:.24rem;margin-top:.14rem}.swatches{display:flex;gap:3px}.swatches i{width:.85rem;height:.85rem;border-radius:50%;border:1px solid #0002}
.custom-choice,.finish-controls,#custom-colors,.wall-controls{margin-top:.7rem}.wall-controls{margin-bottom:.3rem}.color-columns{grid-template-columns:repeat(3,minmax(0,1fr))}
.drop{display:flex;justify-content:center;align-items:center;gap:.55rem;position:relative;border:1px dashed #8da394;background:#f3f7f3;padding:.85rem;cursor:pointer;font-size:.92rem}
.drop:focus-within{outline:2px solid var(--green);outline-offset:3px}.drop input{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer}
.previews{display:flex;flex-wrap:wrap;gap:.55rem;margin-top:.6rem}.previews:empty{display:none}.previews img{width:72px;height:72px;object-fit:cover}
.fields label{display:block;font-size:.9rem;font-weight:620}.fields input,.fields textarea,.fields select{display:block;width:100%;margin:.22rem 0 0;padding:.58rem;border:1px solid #aabbae;border-radius:2px;color:var(--ink);background:#fff;font-weight:400}
.fields textarea{resize:vertical}.fields .columns+label{margin-top:.75rem}
.fields select{appearance:none;padding-right:1.75rem;background:linear-gradient(45deg,transparent 50%,var(--ink) 50%) right .95rem center/5px 5px no-repeat,linear-gradient(135deg,var(--ink) 50%,transparent 50%) right .66rem center/5px 5px no-repeat,#fff}
.wall-controls input[type=file]{font-size:.82rem}.wall-controls input::file-selector-button{border:1px solid var(--line);background:var(--mist);font:inherit;cursor:pointer;margin-right:.4rem}
.wall-preview{margin:.85rem 0 0;border:1px solid var(--line);background:#fff}.wall-scene{position:relative;aspect-ratio:3/2;background:#e9e0d2}.wall-scene .wall-room{display:block;width:100%;height:100%;object-fit:cover}
.wall-art{position:absolute;left:50%;top:62%;transform:translate(-50%,-100%);width:18.75%;height:18.75%;object-fit:cover;outline:clamp(1px,.32vw,4px) solid #695341;box-shadow:2px 3px 6px #281f1b5e}
.wall-preview figcaption{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.15rem .75rem;padding:.57rem .7rem;font-size:.84rem}.wall-preview figcaption span{color:var(--muted)}
.status{margin:.25rem 0 0}.status:empty{display:none}.status.error{color:#8a3039}.portrait-result img{display:block;width:100%;height:auto;margin:.65rem 0}
.portrait-dialog{width:min(94vw,1080px);max-height:92vh;overflow:auto;border:1px solid var(--line);padding:clamp(.75rem,2vw,1.25rem);color:var(--ink);background:var(--paper)}
.portrait-dialog::backdrop{background:#152820df}.portrait-dialog>form{display:flex;justify-content:flex-end;margin-bottom:.6rem}.dialog-close{color:var(--ink);border:1px solid var(--line);background:white;padding:.25rem .55rem;font-size:.88rem}
.dialog-layout{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(235px,1fr);gap:clamp(1rem,3vw,2rem);align-items:start}.dialog-art{display:grid;place-items:center;background:var(--mist);padding:clamp(.55rem,1.4vw,1rem)}
.dialog-art img{display:block;max-width:100%;max-height:65vh;object-fit:contain}.dialog-details{display:grid;gap:.65rem}.dialog-details h2{font-size:clamp(2rem,4vw,3.1rem)}.dialog-details p{margin:.25rem 0;color:var(--muted)}
.dialog-art img[data-frame="Walnut"],.wall-art[data-frame="Walnut"]{outline:4px solid #604632}.dialog-art img[data-frame="Black"],.wall-art[data-frame="Black"]{outline:4px solid #242323}.dialog-art img[data-frame="Natural oak"],.wall-art[data-frame="Natural oak"]{outline:4px solid #bc9a70}.wall-art[data-frame="Unframed"]{outline:0}
.studio{max-width:850px;margin:auto;padding:3rem 1.15rem;min-height:65vh}.studio h1{font-size:clamp(3rem,6vw,5rem)}#requests{list-style:none;padding:0;display:grid;gap:.45rem}#requests button{width:100%;text-align:left;background:#fff;border:1px solid var(--line);padding:.55rem;color:var(--ink)}
#detail{margin-top:1.4rem;white-space:pre-wrap}#detail a{display:inline-grid;margin:0 .65rem .65rem 0;font-size:.88rem}#detail img{width:135px;height:115px;object-fit:cover}
@media(max-width:880px){.gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.request-layout{grid-template-columns:minmax(0,1fr);gap:1.4rem}.form-intro{position:static}.request-nav{display:flex;flex-wrap:wrap;gap:.35rem .75rem;max-width:none;margin-top:.7rem}.request-nav a{border:0;padding:.15rem 0;text-decoration:underline}}
@media(max-width:650px){.top{flex-wrap:wrap;gap:.65rem}.top nav{gap:.8rem}.brand{font-size:1.85rem}.hero,.dialog-layout{grid-template-columns:1fr}.hero{gap:1.15rem}.hero .intro{padding-block:.3rem}.hero h1{font-size:clamp(3.55rem,11vw,5.2rem)}.hero figure{max-width:none}.gallery-grid{gap:1.05rem .7rem}.portrait-caption h3{font-size:1.5rem}.portrait-caption p,.look-link{font-size:.8rem}.dialog-art img{max-height:46vh}.color-columns{grid-template-columns:1fr}}
@media(max-width:420px){.fields .columns{grid-template-columns:1fr}.art-caption{padding:.42rem}.art-caption small{font-size:.8rem}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
.hero{background:#f1f4ed;gap:clamp(1.25rem,3vw,3rem)}
.hero-prints{display:grid;grid-template-columns:1.15fr 1fr;gap:clamp(.55rem,1.3vw,1.1rem);align-items:center}
.hero-prints figure{min-width:0}.hero-prints figure:nth-child(2){margin-top:2rem}
.hero-prints img{border:clamp(5px,.8vw,12px) solid #fff;box-shadow:0 2px 11px #24382a17}
.hero-prints figcaption{font-size:.8rem}
.collection-controls{display:grid;justify-items:end;gap:.4rem}
.collection-style{display:flex;align-items:center;gap:.45rem;font-size:.88rem;color:var(--muted)}
.collection-style select{font:inherit;background:#fff;color:var(--ink);border:1px solid #bacabd;padding:.35rem .55rem;border-radius:2px}
.gallery-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
.portrait-art{padding:clamp(.45rem,1.5vw,1.25rem);background:#e9eee6}
.portrait-card:nth-child(even) .portrait-art{background:#f4eee2}
.portrait-art img{border:clamp(3px,.5vw,6px) solid #fff;box-shadow:0 2px 8px #24382a1e}
.portrait-caption{display:grid;gap:.28rem}.portrait-caption h3{font-size:1.62rem}
#gallery-empty{color:var(--muted)}
#art-style .choices{grid-template-columns:repeat(5,minmax(0,1fr))}
@media(max-width:1050px){.gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:650px){.hero-prints figure:nth-child(2){margin-top:1rem}.collection-controls{justify-items:start}#art-style .choices{grid-template-columns:repeat(2,minmax(0,1fr))}}


:root{
  --paper:#fff;--ink:#101010;--green:#141414;--muted:#505050;--line:#dedede;--mist:#f2f2f2;
  --display:system-ui,-apple-system,sans-serif;
}
body{font-size:.96rem}
.top{min-height:4.25rem;border-bottom:1px solid #141414;background:#fff}
.brand{gap:.6rem;font:750 1.42rem/.95 var(--display);letter-spacing:-.062em}
.brand small{color:#111;font-size:.65rem;font-weight:650;letter-spacing:.14em}
.top nav{font-size:.86rem}.top nav a:last-child{color:#fff;background:#111;padding:.57rem .77rem}
.top nav a:last-child:hover{background:#3d3d3d;text-decoration:none}
h1,h2,h3{font-weight:650;letter-spacing:-.065em;line-height:1.02}h2{font-size:clamp(2.35rem,4.35vw,4rem)}h3{font-size:1.12rem;letter-spacing:-.038em}
.hero{background:#fff;grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr);padding-block:clamp(1.8rem,5vw,5rem);gap:clamp(1.2rem,3vw,3.8rem)}
.hero h1{font-size:clamp(3.55rem,6.15vw,6.45rem);line-height:.98}.hero h1 em{font-style:normal;font-weight:650;color:#111}
.eyebrow{color:#111;font-size:.68rem;letter-spacing:.16em}.lede{color:#434343;font-size:1rem}
.hero-prints{padding:clamp(.6rem,1.75vw,1.35rem);background:#f2f2f2;gap:clamp(.55rem,1.3vw,1.1rem)}
.hero-prints img{box-shadow:none;border:clamp(4px,.7vw,9px) solid #fff}.hero-prints figcaption{color:#414141;font-size:.76rem}
.button{background:#111;border-color:#111;border-radius:0;color:#fff}.button:hover{background:#333}.button.secondary{background:#fff;color:#111;border-color:#999}.button.secondary:hover{background:#ececec}
.gallery{border-top:1px solid #111}.gallery-heading{align-items:end}.gallery-heading p{color:#505050}
.gallery-filters button{color:#434343}.gallery-filters button[aria-pressed=true]{color:#111;border-bottom-color:#111}
.selection,.collection-style select{background:#fff;border-color:#aaa;color:#111;border-radius:0}
.portrait-art,.portrait-card:nth-child(even) .portrait-art{background:#f1f1f1;border:1px solid #e5e5e5}.portrait-art img{box-shadow:none}
.portrait-caption{border-color:#d9d9d9}.portrait-caption h3{font-size:1.13rem}.look-link{font-size:.83rem}
.request{background:#fff}.request-layout{gap:clamp(1.5rem,5vw,6rem)}
fieldset,.option{border-color:#d4d4d4}.drop{background:#f5f5f5;border-color:#949494}
legend{font:630 1.08rem/1.25 var(--display);letter-spacing:-.015em}
.fields input,.fields textarea,.fields select{border-color:#aaa;border-radius:0}.fields select{background-color:#fff}
.choice input:checked+.option{background:#f3f3f3;border-color:#111;outline-color:#111}
.portrait-dialog::backdrop{background:#000d}.dialog-close,#requests button{border-color:#aaa}
@media(max-width:700px){
  .hero{grid-template-columns:1fr}.hero h1{font-size:clamp(3.3rem,10.5vw,5.2rem)}
  .top{min-height:auto}.top nav a:last-child{padding:.35rem .55rem}
  .portrait-caption h3{font-size:1rem}
}

.product-back{display:inline-block;margin-bottom:1.25rem}
.product-layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:start;gap:clamp(1.5rem,5vw,5rem)}
.product-art{display:grid;place-items:center;margin:0;background:#f2f0ed;padding:clamp(.7rem,3vw,2.5rem)}
.product-art img{display:block;max-width:100%;max-height:min(70vh,42rem);width:auto;height:auto}
.product .product-details h1{margin:0;font-size:clamp(2.75rem,6vw,5.25rem)}
.product-details p{max-width:40ch;color:var(--muted);font-size:1rem}
.product-details .product-description{color:var(--ink);font-size:1.15rem}
.product-orientations{display:grid;gap:.45rem;margin:1.5rem 0}
.product-orientations>span{font-size:.9rem;font-weight:650}
.product-orientations a[aria-current="page"]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink);background:var(--mist)}
@media(min-width:701px){
  .product-gallery:not(:has(.product-color-example)){position:sticky;top:1.25rem}
}
@media(max-width:700px){
  .product{padding-top:.8rem}
  .product-back{margin-bottom:.65rem;font-size:.875rem}
  .product-layout{grid-template-columns:minmax(0,1fr);gap:.85rem}
  .product-art{padding:.65rem}
  .product-art img{max-height:min(32vh,15rem);max-height:min(32svh,15rem)}
  .product .product-details h1{font-size:clamp(2rem,8vw,2.75rem)}
  .product-orientations{gap:.25rem;margin:.65rem 0 .75rem}
  .product-orientations .button{padding:.45rem .75rem}
}

.format-choices{display:flex;flex-wrap:wrap}
.format-choices .choice{flex:1 0 max-content}
.format-choices .art-caption{padding-inline:.5rem;text-align:center}
.format-choices .art-caption strong{font-size:.85rem;white-space:nowrap}
.format-choices .option strong::after{content:" ✓";visibility:hidden}
.format-choices .choice input:checked+.option strong::after{content:" ✓";visibility:visible}
.frame-choices{grid-template-columns:repeat(4,minmax(0,1fr))}
.frame-choice .option{padding:0;height:100%}
.frame-sample{display:grid;place-items:center;aspect-ratio:1;background:#f1efeb;padding:12%}
.frame-sample img{display:block;width:100%;height:100%;max-height:6rem;object-fit:cover;border:clamp(3px,.55vw,8px) solid transparent}
.frame-sample .frame-walnut{border-color:#63432e}
.frame-sample .frame-black{border-color:#252321}
.frame-sample .frame-oak{border-color:#c2a076}
.frame-choice .art-caption{padding:.4rem}
@media(max-width:480px){.frame-choices{grid-template-columns:repeat(2,minmax(0,1fr))}}

.hero-palette-art:hover img{opacity:1}
.product-color-example{margin:1.25rem 0 0;text-align:center}
.product-color-example img{display:block;margin:auto;width:min(100%,20rem);height:auto}
.product-color-example figcaption{margin-top:.45rem;color:var(--muted);font-size:.9rem}
`

export const script = String.raw`

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.animate([{opacity: 0, transform: 'translateY(12px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 480, easing: 'ease-out'})
      reveal.unobserve(entry.target)
    }
  }, {threshold: 0.12})
  document.querySelectorAll('.oil-example-grid figure').forEach(figure => {
    if (figure.getBoundingClientRect().top >= window.innerHeight) reveal.observe(figure)
  })
}
const form = document.querySelector('#request-form')
async function api(url, options) {
  const response = await fetch(url, options)
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Please try again.')
  return data
}
if (form) {
  const previewCards = form.querySelectorAll('#art-style .art-choice')
  previewCards.forEach(card => {
    card.addEventListener('pointerleave', () => card.classList.remove('preview-dismissed'))
    card.addEventListener('focusout', () => card.classList.remove('preview-dismissed'))
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      previewCards.forEach(card => {
        if (card.matches(':hover, :focus-within')) card.classList.add('preview-dismissed')
      })
    }
  })
  const input = form.elements.photos
  const previews = document.querySelector('#previews')
  const status = document.querySelector('#form-status')
  const buttons = [...form.querySelectorAll('button[type="submit"]')]
  const result = document.querySelector('#portrait-result')
  const resultTitle = document.querySelector('#portrait-title')
  const resultImage = document.querySelector('#generated-portrait')
  const download = document.querySelector('#download-portrait')
  const customColors = document.querySelector('#custom-colors')
  const colorInputs = [...customColors.querySelectorAll('input')]
  const printSize = form.elements.printSize
  const selectedOrientation = () => form.elements.style.value.split('|')[0]
  function syncPrintOrientation() {
    const orientation = selectedOrientation()
    for (const group of printSize.querySelectorAll('optgroup')) {
      group.disabled = orientation !== '' && group.dataset.orientation !== orientation
      group.hidden = group.disabled
    }
    if (printSize.selectedOptions[0]?.parentElement.disabled) printSize.value = ''
  }
  function syncColorFields() {
    const enabled = form.elements.palette.value === 'Custom Palette'
    customColors.hidden = !enabled
    colorInputs.forEach(input => {
      input.disabled = !enabled
      input.required = false
    })
    colorInputs[0].required = enabled
  }
  form.addEventListener('change', event => {
    if (event.target.name === 'style') syncPrintOrientation()
    if (event.target.name === 'palette') syncColorFields()
  })
  syncColorFields()
  syncPrintOrientation()
  let urls = []
  let portraitUrl
  function clearPreviews() {
    urls.forEach(url => URL.revokeObjectURL(url))
    urls = []
    previews.replaceChildren()
  }
  input.addEventListener('change', () => {
    clearPreviews()
    const files = [...input.files]
    const valid = files.length <= 3 && files.every(file => ['image/png','image/jpeg','image/webp'].includes(file.type) && file.size <= 5 * 1024 ** 2)
    input.setCustomValidity(valid ? '' : 'Choose up to 3 JPG, PNG or WebP photos, 5 MB each.')
    if (!valid) { input.reportValidity(); return }
    files.forEach(file => {
      const image = new Image()
      image.alt = file.name
      image.src = URL.createObjectURL(file)
      urls.push(image.src)
      previews.append(image)
    })
  })
  form.addEventListener('submit', async event => {
    event.preventDefault()
    const data = new FormData(form)
    const pet = String(data.get('pet')).trim()
    const requestOnly = event.submitter?.value !== 'generate'
    buttons.forEach(button => { button.disabled = true })
    status.className = 'status'
    status.textContent = requestOnly ? 'Sending your request…' : 'Painting your portrait. This may take a minute or two…'
    try {
      if (requestOnly) {
        await api('/api/requests', {method:'POST', body:data})
        status.textContent = 'Your portrait request for ' + pet + ' was received.'
        status.focus()
        return
      }
      const response = await fetch('/api/portraits', {method:'POST', body:data})
      if (!response.ok || !response.headers.get('Content-Type')?.startsWith('image/jpeg')) {
        const error = await response.json().catch(() => null)
        throw new Error(error?.error || 'Your portrait couldn’t be generated. Please try again.')
      }
      const image = await response.blob()
      if (portraitUrl) URL.revokeObjectURL(portraitUrl)
      portraitUrl = URL.createObjectURL(image)
      resultImage.src = portraitUrl
      resultImage.alt = 'Generated portrait of ' + pet
      download.href = portraitUrl
      resultTitle.textContent = 'Your portrait of ' + pet
      result.hidden = false
      status.textContent = 'Your portrait is ready.'
      resultTitle.focus()
    } catch(error) {
      status.className = 'status error'
      status.textContent = error.message
    } finally { buttons.forEach(button => { button.disabled = false }) }
  })
}
const list = document.querySelector('#requests')
if (list) {
  const detail = document.querySelector('#detail')
  const status = document.querySelector('#inbox-status')
  const more = document.querySelector('#more')
  let cursor
  async function openRequest(id) {
    try {
      const item = await api('/api/studio/' + id)
      const title = document.createElement('h2')
      title.textContent = item.pet
      const info = document.createElement('p')
      const palette = Array.isArray(item.customColors) && item.customColors.length
        ? item.palette + ': ' + item.customColors.join(', ')
        : item.palette
      const size = item.printSize ? item.printSize.replace('x', ' × ') + ' in' : 'Size to be decided'
      info.textContent = [item.email, item.style, palette, size, item.printFormat, item.frame && 'Frame: ' + item.frame, item.notes].filter(Boolean).join('\n')
      detail.replaceChildren(title, info)
      if (item.hasPortrait) {
        const link = document.createElement('a')
        link.href = '/api/studio/' + id + '/portrait'
        link.download = 'portrait.jpg'
        link.textContent = 'Download finished portrait'
        detail.append(link, document.createElement('br'))
      }
      for (let i = 0; i < item.count; i++) {
        const link = document.createElement('a')
        const image = new Image()
        image.src = '/api/studio/' + id + '/' + i
        image.alt = ''
        link.href = image.src
        link.download = ''
        link.append(image, 'Download photo ' + (i + 1))
        detail.append(link)
      }
      detail.focus()
    } catch(error) { status.textContent = error.message }
  }
  async function load() {
    more.disabled = true
    status.textContent = 'Loading requests…'
    try {
      const data = await api('/api/studio/list' + (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''))
      data.items.forEach(item => {
        const row = document.createElement('li')
        const button = document.createElement('button')
        button.textContent = item.pet + ' · ' + new Date(item.date).toLocaleDateString()
        button.onclick = () => openRequest(item.id)
        row.append(button)
        list.append(row)
      })
      cursor = data.next
      more.hidden = !cursor
      status.textContent = list.children.length ? '' : 'No portrait requests yet.'
    } catch (error) { status.textContent = error.message }
    finally { more.disabled = false }
  }
  more.onclick = load
  load()
}
`
