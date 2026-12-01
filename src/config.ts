// ─────────────────────────────────────────────────────────────
// Site-wide settings. Everything marked TODO is a placeholder:
// swap in the real value or leave it null so it stays hidden.
// Never ship a fake number.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Owen Andrews',
  title: 'Owen Andrews | Cybersecurity and Red Teaming',
  description:
    'Cybersecurity student at App State focused on red teaming and AI security. Tools, labs, writeups, and certs in progress.',
  year: 2026,
};

// Emails are stored pre-encoded (reversed, then base64) so the plain address is never in the repo or the HTML.
// To encode a new value:  node -e "console.log(btoa('you'.split('').reverse().join('')))"
export type Email = { user: string; domain: string };

export const CONTACT = {
  // Career email (encoded, see note above).
  email: { user: 'MzM5MHN3ZXJkbmFv', domain: 'bW9jLmxpYW1n' } as Email,
  linkedin: 'https://www.linkedin.com/in/owen-andrews0215/',
  github: 'https://github.com/owena0215',
  // TODO: drop resume.pdf into /public and set this to 'resume.pdf'.
  // While null, the "Download PDF" button is hidden.
  resumePdf: null as string | null,
};

export const HERO_INFO = [
  { label: 'Location', value: 'Boone and Charlotte, NC' },
  { label: 'Study', value: 'Appalachian State, Cybersecurity BS, Class of 2029' },
  { label: 'Focus', value: 'Red teaming, pen testing, AI security' },
  { label: 'Status', value: 'Open to summer 2027 internships' },
  { label: 'Also', value: 'Hard techno producer and DJ as wisuul.' },
];

// Stats row in Labs and Writeups. Leave null until it is real.
// "Writeups published" is counted automatically from src/content/writeups.
export const LAB_STATS = {
  boxesRooted: null as number | null,
  ncl: null as { rank: number; of: number } | null,
};

export const EXPERIENCE: { title: string | null; org: string; dates: string }[] = [
  { title: 'Ecommerce Developer', org: 'Two Bros Bows', dates: 'Oct 2025 to present' },
  { title: 'Rental Shop', org: 'Beech Mountain', dates: 'Dec 2026 to present' },
  { title: 'Lifeguard', org: 'App State', dates: 'Sep 2025 to present' },
  { title: 'Summer Camp Counselor', org: 'YMCA Lake Norman', dates: '2026' },
];

export const EDUCATION = {
  school: 'Appalachian State University',
  degree: 'Cybersecurity BS',
  dates: 'Expected 2029',
};

export const WISUUL = {
  // Booking email, separate from the career email (encoded).
  bookingEmail: { user: 'Y24ubHV1c2l3', domain: 'bW9jLmxpYW1n' } as Email,
  // TODO: point these at the actual After Image EP set and featured mix.
  featuredRelease: { title: 'After Image EP', soundcloud: 'https://soundcloud.com/wisuul' },
  featuredMix: { title: 'Featured mix', soundcloud: 'https://soundcloud.com/wisuul' },
  played: [
    { venue: 'Hangar 1819', city: 'Greensboro' },
    { venue: 'Milestone Club', city: 'Charlotte' },
    { venue: "Betsey's Barn", city: 'Boone' },
  ],
  releases: [
    // Add more releases below After Image EP. year: null hides the year.
    { title: 'After Image EP', type: 'EP', year: null as number | null, href: 'https://soundcloud.com/wisuul' },
  ],
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/wisuul' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@wisuul' },
    { label: 'SoundCloud', href: 'https://soundcloud.com/wisuul' },
    { label: 'Spotify', href: 'https://open.spotify.com/artist/3jAnBWNpVg6oF0BFaJcQsv' },
  ],
  // TODO: drop files in /public/press and set href, e.g. 'press/wisuul-photos.zip'.
  // While null, the item shows "on request" and links to the booking email.
  downloads: [
    { label: 'Press photos', format: 'ZIP', href: null as string | null },
    { label: 'Logo files', format: 'ZIP', href: null as string | null },
    { label: 'Tech rider', format: 'PDF', href: null as string | null },
  ],
  // TODO: background loop for the wisuul. section, e.g.
  // { mp4: 'media/wisuul-loop.mp4', webm: 'media/wisuul-loop.webm' }
  // Keep it ~5s, muted, black and white, under 2 MB. While null, the static poster shows.
  bgVideo: null as { mp4?: string; webm?: string } | null,
  poster: 'media/wisuul-poster.svg',
  // TODO: black and white press photo for /wisuul, e.g. 'press/hero.jpg'. Null shows the poster.
  pressPhoto: null as string | null,
};
