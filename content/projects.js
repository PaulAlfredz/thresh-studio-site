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
// soon: true shows the project as a "Coming soon" card that can't be opened.

export const services = ['Brand', 'Web', 'App', 'Motion'];

export const projects = [
  {
    slug: 'amidarh',
    client: 'Amidarh',
    kind: 'Launch video',
    tags: ['Motion'],
    year: '2026',
    cover: '/media/amidarh/cover.jpg',
    coverAlt: 'Two hands reaching for each other, from the Creation of Adam, labelled Knowledge and Infrastructure',
    summary: 'A launch video that shows Amidarh as one calm place to run a whole learning environment.',
    team: 'Thresh Studio',
    blocks: [
      { type: 'film', src: '/media/amidarh/film.mp4', poster: '/media/amidarh/poster.jpg', duration: '0:56' },
      { type: 'text', heading: 'The brief', body: 'Amidarh brings everything a school or learning business needs into one platform. The launch had to show it as modern without overwhelming the people it is for: clear, relatable and easy to understand.' },
      { type: 'text', heading: 'What we did', body: 'Creative direction, brand direction and the launch video. We kept the visual language minimal: clean compositions, restrained type and focused product moments. The story moves from scattered tools, to one system, to the product itself, then closes on the brand.' },
      { type: 'text', heading: 'The result', body: 'A clean launch piece that makes Amidarh easy to understand in under a minute, and keeps the audience on the product rather than the animation.' },
      { type: 'media', src: '/media/amidarh/loop.mp4', poster: '/media/amidarh/poster.jpg', alt: 'Amidarh product screens animating in, from the launch video', ratio: '16 / 9', caption: 'Product moments from the film' },
      { type: 'gallery', items: [
        { src: '/media/amidarh/chat.webp', alt: 'Chat bubbles over a campus: the scattered group chats Amidarh replaces', caption: 'The problem' },
        { src: '/media/amidarh/apps.webp', alt: 'Zoom, Telegram and other app windows piling up', caption: 'Too many tools' },
        { src: '/media/amidarh/brand.webp', alt: 'Amidarh mark with Build. Charge. Scale. and a Start free button', caption: 'Brand close' },
      ] },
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
    slug: 'review',
    client: 'ReView',
    kind: 'Product launch video',
    tags: ['Motion'],
    year: '2026',
    cover: '/media/review/cover.jpg',
    coverAlt: 'A glowing rainbow timer reading 80,000 mins under the words that’s over',
    summary: 'A launch film for ReView, an AI check that turns hours of video review into minutes.',
    team: 'Thresh Studio',
    blocks: [
      { type: 'film', src: '/media/review/film.mp4', poster: '/media/review/poster.jpg', duration: '1:48' },
      { type: 'text', heading: 'The brief', body: 'ReView reads every frame of a video and flags what a person would have to catch by hand: spelling mistakes in on-screen text, wrong captions, broken timelines. The film had to show how much time that manual checking eats, then show ReView taking it away.' },
      { type: 'text', heading: 'What we did', body: 'We built the story on numbers people feel. Over 2,000 videos in a single quarter. More than 80,000 minutes, 1,300 hours, spent checking them. Then the turn: hours to minutes. The rest is the product doing its job: upload a video, let the AI check it, see each error with its time code and its correction. The film closes on the promise: review, refine, release.' },
      { type: 'text', heading: 'The result', body: 'A clear, quick launch film in ReView’s navy and red that explains an AI product without jargon, and keeps the focus on what teams get back: time to scale and room to be creative.' },
      { type: 'media', src: '/media/review/loop.mp4', poster: '/media/review/cover.jpg', alt: 'A timer counting up past 80,000 minutes, from the film', ratio: '16 / 9', caption: 'The cost of checking by hand' },
      { type: 'gallery', items: [
        { src: '/media/review/minutes.webp', alt: 'Hours to minutes, in red on navy', caption: 'The turn' },
        { src: '/media/review/errors.webp', alt: 'An error card: a spelling mistake at 0:01:55 with the original and the correction', caption: 'Every error, with its time code' },
        { src: '/media/review/release.webp', alt: 'Review. Refine. Release. above the ReView sign-in screen', caption: 'Review. Refine. Release.' },
      ] },
    ],
  },
  // Coming soon: shown on Home and Work with a "Coming soon" label, and can't be opened yet.
  { slug: 'x360', client: 'X360', kind: '3D website', tags: ['Web'], year: '2026', soon: true, cover: '/media/covers/x360.jpg', coverAlt: 'A camouflage game controller over a dark orange glow, with the line Stand by to drop' },
  { slug: 'jada-ride', client: 'JADA Ride', kind: 'Website design', tags: ['Web', 'App'], year: '2026', soon: true, cover: '/media/covers/jada-ride.jpg', coverAlt: 'The Jada site: a smiling driver behind the line Journey made easy, beside a Book in the Jada app card' },
  { slug: 'rans', client: 'RANS', kind: 'Website design', tags: ['Web'], year: '2026', soon: true, cover: '/media/covers/rans.jpg', coverAlt: 'The RANS S-21 Outbound aircraft on charcoal under the line Kit or ready to fly' },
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
];

export const getProject = (slug) => projects.find((p) => p.slug === slug && !p.soon);
// Projects that have a case study page
export const openProjects = projects.filter((p) => !p.soon);
