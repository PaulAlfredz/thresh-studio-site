// Studio details used across the site. Replace the [bracketed] values when ready.
export const site = {
  name: 'Thresh Studio',
  url: 'https://threshstudioz.com',
  email: 'threshstudioz@gmail.com',
  calendly: 'https://calendly.com/threshstudioz/30min',
  social: [
    ['Instagram', 'https://instagram.com/'],
    ['LinkedIn', 'https://linkedin.com/'],
    ['Behance', 'https://behance.net/'],
  ],
  showreel: { src: '/media/reel.mp4', poster: '/media/reel.jpg', duration: '1:20' },
  // Client words on Home. Tala's quote is from an email (26 Dec 2026). StudyRadar has no written
  // quote yet, so it shows as a plain credit (credit: true, no quote marks) until Mr Ola approves one.
  quotes: [
    {
      text: 'Thank you for your partnership this year. We truly enjoyed working with you on the launch videos.',
      name: 'Oyinloluwa',
      role: 'Tala Labs',
      photo: '/media/quote-oyinloluwa.jpg',
    },
    {
      credit: true,
      text: 'For StudyRadar we made the brand, the launch videos and the promotional videos.',
      name: 'Ola Omolasoye',
      role: 'StudyRadar',
      photo: '/media/quote-ola.jpg',
    },
  ],
  // Logos are one-colour PNGs (charcoal on transparent), 120px tall. w = width at that height.
  // Each logo also has a full-colour copy in /logos/colour/ that fades in on hover. color = the name's hover colour.
  // mark: true means the file is a symbol only, so the name is set beside it. No src = name only.
  clients: [
    { name: 'Amidarh', src: '/logos/amidarh.png', w: 120, mark: true, color: '#000000' },
    { name: 'Miva Open University', src: '/logos/miva.png', w: 371, size: 1.25 },
    { name: 'Axelar', src: '/logos/axelar.png', w: 502 },
    { name: 'Tala Labs', src: '/logos/tala.png', w: 327 },
    { name: 'Jada', src: '/logos/jada.png', w: 137, mark: true, color: '#FFA700' },
    { name: 'VidAU', src: '/logos/vidau.png', w: 120 },
    { name: 'StudyRadar', src: '/logos/studyradar.png', w: 522, size: 1.1 },
    { name: 'Bagz Media', src: '/logos/bagz.png', w: 399 },
    { name: 'PEPE', color: '#3D8B37' },
  ],
};
