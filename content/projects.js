// Work and case studies.
//
// Media in a case study can be any of these, picked by file extension:
//   images   .jpg .jpeg .png .webp .avif .gif .svg   (an animated GIF or WebP just plays)
//   video    .mp4 .webm .mov                          (loops silently, like a GIF, unless `film: true`)
//   embed    a Vimeo or YouTube link
// Drop files into /public/media and list them in `blocks` below.
//
// Block types:
//   { type: 'film',  src, poster, duration }                 big film with the PLAY mark and sound
//   { type: 'text',  heading, body }                         heading on the left, paragraph on the right
//   { type: 'media', src, alt, ratio, caption, poster }      one full-width image, GIF or clip
//   { type: 'gallery', items: [media, ...] }                 smart grid: any number of pictures, laid
//                                                            out in rows by each picture's own shape
//                                                            (wide shots get a row, portraits pair up)
//   'pair' and 'trio' still work and use the same smart grid.
//   { type: 'shoz' }                                        the ready-made Shoz case study (content/shoz.js)
//   { type: 'stats', items: [{ value, label }] }             results
//
// Anything in [square brackets] is a placeholder waiting on real content.

export const services = ['Brand', 'Web', 'App', 'Motion'];

export const projects = [
  {
    slug: 'amidarh',
    client: 'Amidarh',
    kind: 'Launch film',
    tags: ['Motion'],
    year: '2026',
    cover: '/media/crew.jpg',
    coverAlt: 'Film crew setting up a shot (stock placeholder)',
    summary: '[One sentence on the result: what the film did for Amidarh’s launch.]',
    team: '[Director, DOP, editor]',
    blocks: [
      { type: 'film', src: '/media/film.mp4', poster: '/media/film.jpg', duration: '0:45' },
      { type: 'text', heading: 'The brief', body: '[What Amidarh needed and why. Two or three sentences in their words.]' },
      { type: 'text', heading: 'What we did', body: '[The idea, the shoot and the edit. Name the choices that made it work.]' },
      { type: 'text', heading: 'The result', body: '[Numbers or a quote from the client, once Amidarh agrees to share them.]' },
      { type: 'media', src: '/media/reel.mp4', poster: '/media/reel.jpg', alt: 'Clip from the edit (stock placeholder)', ratio: '21 / 9', caption: 'Looping clip' },
      { type: 'gallery', items: [
        { src: '/media/stage.jpg', alt: 'Stage and lights (stock placeholder)', caption: 'On set' },
        { src: '/media/night.jpg', alt: 'Night shoot (stock placeholder)', caption: 'Night shoot' },
        { src: '/media/loop.gif', alt: 'Animated GIF from the film (stock placeholder)', caption: 'GIF' },
        { src: '/media/loop.webp', alt: 'Animated WebP from the film (stock placeholder)', caption: 'Animated WebP' },
        { src: '/media/loop.webm', alt: 'WebM loop from the reel (stock placeholder)', caption: 'WebM loop' },
        { src: '/media/phone.jpg', alt: 'Phone held up outdoors (stock placeholder)', caption: 'Social cut' },
        { src: '/media/app.jpg', alt: 'App screens (stock placeholder)', caption: 'Launch page' },
      ] },
      { type: 'stats', items: [{ value: '[0.0M]', label: 'Views in the first week' }, { value: '[00%]', label: 'Watched to the end' }, { value: '[00]', label: 'Countries it reached' }] },
    ],
  },
  {
    slug: 'shoz',
    client: 'Shoz',
    kind: 'Name, logo and brand',
    tags: ['Brand', 'Web', 'Motion'],
    year: '2026',
    cover: '/media/shoz/thumbnail.jpg',
    share: '/media/shoz/share.jpg',
    coverAlt: 'A small market stall with a striped roof and the Shoz sign',
    summary: 'Name, logo and brand for a shop assistant that lives in WhatsApp. Your whole shop. One chat.',
    team: 'Thresh Studio',
    blocks: [{ type: 'shoz' }],
  },
  {
    slug: 'client-website',
    client: '[Client]',
    kind: 'Website',
    tags: ['Web'],
    year: '2026',
    cover: '/media/laptop.jpg',
    coverAlt: 'Laptop on a wooden desk (stock placeholder)',
    summary: '[One sentence on what the new site changed for the client.]',
    team: '[Design, development]',
    blocks: [
      { type: 'media', src: '/media/laptop.jpg', alt: 'Laptop on a desk (stock placeholder)', ratio: '21 / 9' },
      { type: 'text', heading: 'The brief', body: '[What the client needed.]' },
      { type: 'text', heading: 'What we did', body: '[Site map, design, build and the CMS the team now uses.]' },
      { type: 'gallery', items: [
        { src: '/media/sketch.jpg', alt: 'Wireframe sketches (stock placeholder)', caption: 'Sketches' },
        { src: '/media/dsys.jpg', alt: 'Design system on a monitor (stock placeholder)', caption: 'System' },
        { src: '/media/desk.jpg', alt: 'Desk with devices (stock placeholder)', caption: 'Build' },
      ] },
    ],
  },
  {
    slug: 'client-app',
    client: '[Client]',
    kind: 'App design and build',
    tags: ['App'],
    year: '2026',
    cover: '/media/phone.jpg',
    coverAlt: 'Phone held up against a blurred lake (stock placeholder)',
    summary: '[One sentence on what the app does and how it landed.]',
    team: '[Product design, iOS, Android]',
    blocks: [
      { type: 'media', src: '/media/app.jpg', alt: 'App screens (stock placeholder)', ratio: '21 / 9' },
      { type: 'text', heading: 'The brief', body: '[What the client needed.]' },
      { type: 'text', heading: 'What we did', body: '[Prototype, design, build and launch.]' },
      { type: 'gallery', items: [
        { src: '/media/app.jpg', alt: 'App screens (stock placeholder)', caption: 'Onboarding' },
        { src: '/media/phone.jpg', alt: 'Phone held up outdoors (stock placeholder)', caption: 'In the hand' },
        { src: '/media/dash.jpg', alt: 'Finance app on a phone (stock placeholder)', caption: 'Dashboard' },
      ] },
    ],
  },
  {
    slug: 'thresh-studio',
    client: 'Thresh Studio',
    kind: 'Brand identity',
    tags: ['Brand'],
    year: '2026',
    cover: null,
    summary: 'A quiet identity built around the mark we already had: charcoal, one line of gold, and type that gets out of the way.',
    team: 'Thresh Studio',
    blocks: [
      { type: 'text', heading: 'The brief', body: 'Give the studio one look across the site, decks, invoices and films, without redrawing the logo.' },
      { type: 'text', heading: 'What we did', body: 'Threshold: charcoal and mist, gold kept to about three percent of any layout, one gold line per screen, Inter Tight and Inter.' },
      { type: 'media', src: '/media/dsys.jpg', alt: 'Design system on a monitor (stock placeholder)', ratio: '21 / 9' },
    ],
  },
  { slug: 'banking-app', client: '[Client]', kind: 'Banking app', tags: ['App'], year: '2025', cover: '/media/dash.jpg', coverAlt: 'Hand holding a phone with a finance app (stock placeholder)', summary: '[Summary]', team: '[Team]', blocks: [{ type: 'text', heading: 'The brief', body: '[Coming soon.]' }] },
  { slug: 'product-launch-film', client: '[Client]', kind: 'Product launch film', tags: ['Motion'], year: '2025', cover: '/media/stage.jpg', coverAlt: 'Studio stage with lights (stock placeholder)', summary: '[Summary]', team: '[Team]', blocks: [{ type: 'text', heading: 'The brief', body: '[Coming soon.]' }] },
  { slug: 'design-system', client: '[Client]', kind: 'Design system', tags: ['Brand', 'Web'], year: '2025', cover: '/media/dsys.jpg', coverAlt: 'Design system on a monitor (stock placeholder)', summary: '[Summary]', team: '[Team]', blocks: [{ type: 'text', heading: 'The brief', body: '[Coming soon.]' }] },
  { slug: 'ecommerce-site', client: '[Client]', kind: 'E-commerce site', tags: ['Web'], year: '2025', cover: '/media/sketch.jpg', coverAlt: 'Wireframe sketches (stock placeholder)', summary: '[Summary]', team: '[Team]', blocks: [{ type: 'text', heading: 'The brief', body: '[Coming soon.]' }] },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
