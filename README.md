# Thresh Studio website

The Quiet design, built with Next.js (App Router). Every page is static.

## Run it
```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live
- `content/site.js`: email, Calendly, socials, showreel, client quote and client names
- `content/projects.js`: every project and its case study blocks (see the notes at the top of that file)
- `public/media/`: images and videos. Drop GIF, WebP, AVIF, JPG, PNG, MP4, WebM or MOV files here, or use a Vimeo or YouTube link
- `app/globals.css`: the Quiet design tokens and all styles
- `components/Reel.jsx`: the showreel and the PLAY mark
- `components/Motion.jsx`: custom cursor and scroll reveals

Anything in [square brackets] is a placeholder. Photos and clips are free stock (Unsplash, Pexels) until the real work is added.

The contact form opens the visitor's email app for now. It can post to an API route once a mail service is set up.
