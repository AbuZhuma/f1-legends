// Verified image URLs — Unsplash + Wikimedia Commons (CC BY/BY-SA/CC0/OGL)
// All URLs return HTTP 200 image/jpeg. See /credits at footer for attribution.

const U = (id, w = 1200, h = null) => {
  const params = new URLSearchParams({ w: String(w), q: '80', auto: 'format', fit: 'crop' });
  if (h) params.set('h', String(h));
  return `https://images.unsplash.com/photo-${id}?${params.toString()}`;
};

export const IMAGES = {
  // Hero / fallback
  heroCar: U('1749952648879-fb2b68ab431e', 1920),     // dramatic night F1
  heroCarAlt: U('1614949194403-9602bdc14a3a', 1920),  // red/black F1 daytime

  // Backgrounds
  trackKerb: U('1678919225767-c2d4dff33ab4', 1920),
  trackGroup: U('1623258406180-df4c68d0798f', 1920),
  pitGarage: U('1759169955484-1cb6f123fc64', 1600),
  showroom: U('1776102669015-21d5f6c0cdf8', 1600),

  // Categories / lots / story tiles (square 800)
  helmet:   U('1758506971824-2fe82e764816', 800),
  suit:     U('1761751237888-c56ef5639e44', 800),
  gloves:   U('1761344528622-d305c2c6e1f6', 800),
  cap:      U('1519079754742-f83afaef6d35', 800),
  poster:   U('1772140067309-e973df800f8f', 800),
  model:    U('1696824711755-6074a43fc1d1', 800),
  modelAlt: U('1696824711688-171f379badcc', 800),
};

// Wikimedia is strict about widths: 250, 330, 500, 960, 1280, 1920 only.
const W = (path, w = 500) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${w}px-${path.split('/').pop()}`;

export const PILOT_PHOTOS = {
  senna:      W('6/65/Ayrton_Senna_9_%28cropped%29.jpg', 500),
  schumacher: W('3/32/A%C3%A9cio_Neves%2C_Michael_Schumacher_e_Didi_%28Cropped%29.jpg', 500),
  hamilton:   W('d/d3/Prime_Minister_Keir_Starmer_meets_Sir_Lewis_Hamilton_%2854566928382%29_%28cropped%29.jpg', 500),
  verstappen: W('5/52/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro_%28medium_crop%29.jpg', 500),
  lauda:      W('2/2d/Lauda_at_1982_Dutch_Grand_Prix.jpg', 500),
  fangio:     W('2/20/Fangio_in_1955_%28cropped%29.jpg', 500),
  prost:      W('7/74/Festival_automobile_international_2015_-_Photocall_-_065_%28cropped3%29.jpg', 500),
  raikkonen:  W('f/ff/F12019_Schloss_Gabelhofen_%2822%29_%28cropped%29.jpg', 500),
};

export const CREDITS = [
  { name: 'Senna',       license: 'CC BY 2.0',   page: 'https://commons.wikimedia.org/wiki/File:Ayrton_Senna_9_(cropped).jpg' },
  { name: 'Schumacher',  license: 'CC BY 2.0',   page: 'https://commons.wikimedia.org/wiki/File:A%C3%A9cio_Neves,_Michael_Schumacher_e_Didi_(Cropped).jpg' },
  { name: 'Hamilton',    license: 'OGL v3.0',    page: 'https://commons.wikimedia.org/wiki/File:Prime_Minister_Keir_Starmer_meets_Sir_Lewis_Hamilton_(54566928382)_(cropped).jpg' },
  { name: 'Verstappen',  license: 'CC BY-SA 4.0',page: 'https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport,_Formel_1,_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro_(medium_crop).jpg' },
  { name: 'Lauda',       license: 'CC0 1.0',     page: 'https://commons.wikimedia.org/wiki/File:Lauda_at_1982_Dutch_Grand_Prix.jpg' },
  { name: 'Fangio',      license: 'CC BY 4.0',   page: 'https://commons.wikimedia.org/wiki/File:Fangio_in_1955_(cropped).jpg' },
  { name: 'Prost',       license: 'CC BY-SA 4.0',page: 'https://commons.wikimedia.org/wiki/File:Festival_automobile_international_2015_-_Photocall_-_065_(cropped3).jpg' },
  { name: 'Räikkönen',   license: 'CC BY-SA 4.0',page: 'https://commons.wikimedia.org/wiki/File:F12019_Schloss_Gabelhofen_(22).jpg' },
];

// Map categories -> images
export const CATEGORY_IMAGES = {
  helmet: IMAGES.helmet,
  suit:   IMAGES.suit,
  gloves: IMAGES.gloves,
  cap:    IMAGES.cap,
  poster: IMAGES.poster,
  model:  IMAGES.model,
};
