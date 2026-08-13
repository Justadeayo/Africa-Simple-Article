const countries = [
  {
    name: 'South Africa',
    region: 'Southern Africa',
    tagline: 'Where a continent gathers its horizons.',
    intro: 'A country of cinematic contrast: ocean roads, wine valleys, restless cities and wild spaces where the day begins with a lion’s call.',
    story: 'South Africa rewards curiosity. Start in Cape Town, where Table Mountain frames a city of galleries, gardens and food with a distinctly local point of view. Follow the coast through the Garden Route, then turn inland toward the red soil and open skies of the Kruger region. The country’s most memorable moments often happen between the landmarks: a roadside farm stall, a conversation over fire-cooked food, or a quiet trail at golden hour.',
    highlights: [
      'Cape Town & Table Mountain',
      'Kruger National Park',
      'The Garden Route',
      'Winelands & Franschhoek'
    ],
    image: 'https://images.unsplash.com/photo-1576485375217-d6a95e34d043?auto=format&fit=crop&w=1800&q=85',
    color: '#d66f43'
  },
  {
    name: 'Morocco',
    region: 'North Africa',
    tagline: 'A living mosaic of desert, medina and sea.',
    intro: 'Morocco moves between worlds with ease: tiled courtyards, Atlantic surf, cedar forests and the immense hush of the Sahara.',
    story: 'The best way to meet Morocco is slowly. Lose an afternoon in the ochre lanes of Marrakech, listen for the rhythm of a market, and make time for the blue-washed mountain town of Chefchaouen. Beyond the cities, the Atlas Mountains open into Berber villages and high passes before the landscape dissolves into desert. At every turn, craft is part of the language—from zellige tilework and woven rugs to the ritual of mint tea.',
    highlights: [
      'Marrakech Medina',
      'Sahara Desert',
      'Chefchaouen',
      'Atlas Mountains'
    ],
    image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1800&q=85',
    color: '#c87550'
  },
  {
    name: 'Egypt',
    region: 'North Africa',
    tagline: 'The Nile still writes the story.',
    intro: 'Egypt is an encounter with scale: ancient stone, river life, desert silence and a capital that pulses long after sunset.',
    story: 'Few places make the past feel as immediate as Egypt. In Cairo, the Pyramids of Giza sit at the edge of a vast, living metropolis; in Luxor, temples and tombs line both banks of the Nile. A river cruise reveals the softer rhythm of the country—date palms, feluccas and villages passing by in warm light. Finish by the Red Sea, where coral gardens offer a different kind of wonder beneath the surface.',
    highlights: [
      'Pyramids of Giza',
      'Luxor & the Valley of Kings',
      'Nile felucca ride',
      'Red Sea reefs'
    ],
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1800&q=85',
    color: '#d4a35e'
  },
  {
    name: 'Kenya',
    region: 'East Africa',
    tagline: 'The wild, in its most vivid form.',
    intro: 'Kenya is a country of big skies and close encounters, where the savannah meets the Indian Ocean and every horizon feels alive.',
    story: 'Kenya’s magic is not only in the famous migration. It is in the early light of a Maasai Mara game drive, the snow-capped silhouette of Mount Kenya, and the layered culture of Nairobi’s neighborhoods. Travel east and the landscape changes completely: dhow boats, coral reefs and Swahili architecture create a slower coastal rhythm. Come for the wildlife, stay for the warmth and range of the people who call these places home.',
    highlights: [
      'Maasai Mara',
      'Nairobi National Park',
      'Mount Kenya',
      'Lamu & the coast'
    ],
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85',
    color: '#b97842'
  },
  {
    name: 'Tanzania',
    region: 'East Africa',
    tagline: 'From the roof of Africa to the spice islands.',
    intro: 'Tanzania brings together the drama of the Serengeti, the quiet dignity of Kilimanjaro and the bright, salt-air ease of Zanzibar.',
    story: 'Tanzania feels beautifully expansive. In the Serengeti, the grassland seems to continue forever, while the Ngorongoro Crater gathers an astonishing density of life into one ancient bowl. Further north, Kilimanjaro invites a slower, more personal kind of adventure. Then comes Zanzibar: a place of carved doors, clove-scented air and turquoise water where history is best explored on foot through Stone Town.',
    highlights: [
      'Serengeti National Park',
      'Mount Kilimanjaro',
      'Ngorongoro Crater',
      'Zanzibar'
    ],
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=85',
    color: '#d58f47'
  },
  {
    name: 'Nigeria',
    region: 'West Africa',
    tagline: 'Energy, invention and a thousand rhythms.',
    intro: 'Nigeria is a force of culture: big-hearted cities, extraordinary music, layered food traditions and an entrepreneurial pulse.',
    story: 'Lagos is the natural starting point—a city of galleries, beach clubs, markets and late-night energy that refuses to be put in one category. In Abuja, broad avenues open toward the granite forms of Aso Rock. Across the country, food tells a rich story through pepper, smoke, starch and spice, while Afrobeats and Nollywood continue to shape global culture. Nigeria is best experienced with an open calendar and a willingness to follow the sound.',
    highlights: [
      'Lagos art & food scene',
      'Aso Rock, Abuja',
      'Calabar Carnival',
      'Yankari Game Reserve'
    ],
    image: 'https://images.unsplash.com/photo-1591181520189-abcb0735c65d?auto=format&fit=crop&w=1800&q=85',
    color: '#7e9a54'
  },
  {
    name: 'Ghana',
    region: 'West Africa',
    tagline: 'A warm welcome with a deep memory.',
    intro: 'Ghana pairs easy coastal living with powerful history, creative cities and an unmistakable spirit of welcome.',
    story: 'Accra is bright, social and constantly making something new—design, music, food and art spill into the streets. Along the coast, historic forts and castles hold difficult memories that deserve time and attention, while nearby beaches offer space to breathe. Inland, Lake Volta and the forests around Kumasi reveal a greener, quieter Ghana. The thread connecting it all is hospitality: meals shared, stories exchanged and a door opened before you knock.',
    highlights: [
      'Accra & Osu',
      'Cape Coast castles',
      'Kakum Canopy Walk',
      'Kumasi craft markets'
    ],
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1800&q=85',
    color: '#c67a48'
  },
  {
    name: 'Rwanda',
    region: 'East Africa',
    tagline: 'The land of a thousand green hills.',
    intro: 'Rwanda is compact, calm and intensely beautiful—terraced hills, volcanic forests and a capital with a polished, thoughtful rhythm.',
    story: 'Kigali is a gentle introduction, known for its clean streets, thoughtful cafés and growing creative scene. Beyond the city, the landscape rises and folds into green hills cultivated with remarkable care. In Volcanoes National Park, the chance to observe mountain gorillas is intimate and humbling; Nyungwe Forest brings a different kind of wonder through canopy walks and primate trails. Rwanda invites you to notice the details.',
    highlights: [
      'Kigali',
      'Volcanoes National Park',
      'Nyungwe Forest',
      'Lake Kivu'
    ],
    image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1800&q=85',
    color: '#608c76'
  },
  {
    name: 'Mauritius',
    region: 'Indian Ocean',
    tagline: 'An island shaped by many shores.',
    intro: 'Mauritius is more than a beach escape: volcanic peaks, sugarcane fields, Creole kitchens and water in every shade of blue.',
    story: 'The island’s appeal lies in its variety. Morning can begin on a mountain trail at Black River Gorges and end with a swim in a calm lagoon. Port Louis brings busy markets and street food, while the south and east coasts feel more spacious and elemental. Mauritius carries Indian, African, Chinese, French and Creole influences with an ease that shows up in every plate, place name and celebration.',
    highlights: [
      'Le Morne Brabant',
      'Black River Gorges',
      'Port Louis markets',
      'Île aux Cerfs'
    ],
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1800&q=85',
    color: '#5f9ba1'
  },
  {
    name: 'Senegal',
    region: 'West Africa',
    tagline: 'Where the Atlantic carries the beat.',
    intro: 'Senegal is soulful and sunlit, with a generous table, a proud creative tradition and an ocean that shapes daily life.',
    story: 'Dakar is a city of movement and expression, from the galleries of Plateau to the surf and sunset of the Corniche. The island of Gorée offers a place for reflection, while Saint-Louis preserves a quieter colonial-era elegance at the mouth of the Senegal River. Between them, the country opens into baobab-dotted landscapes, bird-rich wetlands and villages where teranga—the art of welcome—is not a slogan but a way of life.',
    highlights: [
      'Dakar',
      'Gorée Island',
      'Saint-Louis',
      'Sine-Saloum Delta'
    ],
    image: 'https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1800&q=85',
    color: '#d28e53'
  }
];

let active = 0;

const $ = (id) => document.getElementById(id);

function render() {
  const c = countries[active];
  document.documentElement.style.setProperty('--country', c.color);
  $('heroImage').style.backgroundImage = `url("${c.image}")`;
  $('countryNumber').textContent = c.number || String(active + 1).padStart(2, '0');
  $('countryRegion').textContent = c.region;
  $('countryName').textContent = c.name;
  $('countryTagline').textContent = c.tagline;
  $('countryIntro').textContent = c.intro;
  $('countryStory').textContent = c.story;
  $('countryHighlights').innerHTML = c.highlights
    .map((x, i) => `<div class="highlight"><span>0${i + 1}</span><p>${x}</p></div>`)
    .join('');
  $('nextCountry').textContent = countries[(active + 1) % countries.length].name;
  $('progressBar').style.width = `${((active + 1) / countries.length) * 100}%`;
  renderMenu();
}

function renderMenu() {
  $('countryList').innerHTML = countries
    .map(
      (c, i) => `
        <button class="country-option ${i === active ? 'active' : ''}" data-index="${i}">
          <span class="number">${String(i + 1).padStart(2, '0')}</span>
          <span>${c.name}</span>
          <span class="region">${c.region}</span>
          ${i === active ? '<span class="dot"></span>' : ''}
        </button>
      `
    )
    .join('');
  
  document.querySelectorAll('.country-option').forEach((btn) =>
    btn.addEventListener('click', () => {
      active = Number(btn.dataset.index);
      closeMenu();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    })
  );
}

function closeMenu() {
  $('countryMenu').classList.remove('open');
  $('countryMenu').setAttribute('aria-hidden', 'true');
  $('menuTrigger').setAttribute('aria-expanded', 'false');
  $('menuTrigger').querySelector('.menu-icon').textContent = '☰';
}

$('menuTrigger').addEventListener('click', () => {
  const open = $('countryMenu').classList.toggle('open');
  $('countryMenu').setAttribute('aria-hidden', String(!open));
  $('menuTrigger').setAttribute('aria-expanded', String(open));
  $('menuTrigger').querySelector('.menu-icon').textContent = open ? '×' : '☰';
});

$('readButton').addEventListener('click', () =>
  document.querySelector('#article').scrollIntoView({ behavior: 'smooth' })
);

$('previousButton').addEventListener('click', () => {
  active = (active - 1 + countries.length) % countries.length;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

$('nextButton').addEventListener('click', () => {
  active = (active + 1) % countries.length;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
  if (e.key === 'ArrowRight') $('nextButton').click();
  if (e.key === 'ArrowLeft') $('previousButton').click();
});

render();
