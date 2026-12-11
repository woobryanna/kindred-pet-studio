# Kindred Pet Studio

A storefront for commissioning custom pet portraits. Shoppers can browse portrait and landscape compositions, specify colors, format, size and frame, and submit reference photos. The homepage demonstrates palette customization with an animated Cozy Sofa portrait.

[Visit the live storefront](https://kindred-pet-portrait-studio.woo-bryanna.chatgpt.site/)

## Source

- `index.js` is the Worker entry point for the storefront, request submission, and private studio inbox.
- `ui.js` contains the page templates, styles, and browser interactions.
- `hero.js` contains the storefront artwork.

The live site runs on ChatGPT Sites. GitHub hosts this source. A deployment needs an R2 bucket bound as `BUCKET` and a trusted authentication layer that sets the studio user's identity. Configure `STUDIO_OWNER_EMAIL` for private inbox access and `OPENAI_API_KEY` if enabling optional instant previews. Keep both in the deployment environment.
