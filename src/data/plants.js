const createPlantImage = (name, leafColor, accentColor) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#f9f2e8" />
          <stop offset="100%" stop-color="#e2efdc" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" rx="28" fill="url(#bg)" />
      <ellipse cx="356" cy="74" rx="112" ry="54" fill="${accentColor}" opacity="0.2" />
      <ellipse cx="142" cy="248" rx="108" ry="42" fill="${leafColor}" opacity="0.14" />
      <rect x="166" y="210" width="148" height="72" rx="18" fill="#b78463" />
      <rect x="184" y="198" width="112" height="18" rx="9" fill="#c99876" />
      <path d="M239 198c-8-72-10-124-3-154" fill="none" stroke="#3e5843" stroke-width="8" stroke-linecap="round" />
      <path d="M239 137c-62-8-96-53-92-106 54 20 90 40 111 93" fill="${leafColor}" />
      <path d="M239 138c53-28 83-78 69-130-47 19-81 49-91 111" fill="${accentColor}" />
      <path d="M240 164c-47-4-82 18-103 56 42 11 73 11 112-18" fill="${leafColor}" opacity="0.92" />
      <path d="M240 164c42-2 77 12 105 48-40 15-81 13-114-14" fill="${accentColor}" opacity="0.92" />
      <text x="240" y="297" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="#264132">${name}</text>
    </svg>
  `)}`

const categories = [
  {
    name: 'Statement Tropicals',
    description: 'Lush focal plants with dramatic leaves for living rooms and sunrooms.',
  },
  {
    name: 'Pet-Friendly Favorites',
    description: 'Soft-textured greenery chosen for homes shared with curious cats and dogs.',
  },
  {
    name: 'Easy-Care Classics',
    description: 'Reliable plants that handle irregular watering and busy schedules well.',
  },
]

const plants = [
  {
    id: 'monstera-deliciosa',
    name: 'Monstera Deliciosa',
    price: 42,
    category: 'Statement Tropicals',
    tagline: 'Iconic split leaves with gallery-wall energy.',
    image: createPlantImage('Monstera', '#4d8057', '#8bb97d'),
  },
  {
    id: 'bird-of-paradise',
    name: 'Bird of Paradise',
    price: 58,
    category: 'Statement Tropicals',
    tagline: 'Tall stems and paddle leaves for bright corners.',
    image: createPlantImage('Bird of Paradise', '#2f6d52', '#f2b574'),
  },
  {
    id: 'rubber-plant',
    name: 'Rubber Plant',
    price: 36,
    category: 'Statement Tropicals',
    tagline: 'Glossy foliage with a clean, architectural silhouette.',
    image: createPlantImage('Rubber Plant', '#335b45', '#8bc489'),
  },
  {
    id: 'fiddle-leaf-fig',
    name: 'Fiddle Leaf Fig',
    price: 64,
    category: 'Statement Tropicals',
    tagline: 'Large violin-shaped leaves that anchor a room.',
    image: createPlantImage('Fiddle Leaf Fig', '#406b49', '#9fd19c'),
  },
  {
    id: 'banana-palm',
    name: 'Banana Palm',
    price: 52,
    category: 'Statement Tropicals',
    tagline: 'Tropical volume and wide leaves with a breezy feel.',
    image: createPlantImage('Banana Palm', '#5b8a46', '#d9c06c'),
  },
  {
    id: 'philodendron-selloum',
    name: 'Philodendron Selloum',
    price: 47,
    category: 'Statement Tropicals',
    tagline: 'Deep-cut foliage that instantly fills empty space.',
    image: createPlantImage('Philodendron', '#3f7352', '#8dba83'),
  },
  {
    id: 'calathea-medallion',
    name: 'Calathea Medallion',
    price: 31,
    category: 'Pet-Friendly Favorites',
    tagline: 'Painterly leaves with a rich emerald underside.',
    image: createPlantImage('Calathea', '#4d7658', '#ba9ac7'),
  },
  {
    id: 'spider-plant',
    name: 'Spider Plant',
    price: 22,
    category: 'Pet-Friendly Favorites',
    tagline: 'Arching striped leaves and quick-growing pups.',
    image: createPlantImage('Spider Plant', '#628a4c', '#d3d9aa'),
  },
  {
    id: 'areca-palm',
    name: 'Areca Palm',
    price: 38,
    category: 'Pet-Friendly Favorites',
    tagline: 'Feathery fronds that soften modern spaces.',
    image: createPlantImage('Areca Palm', '#5a9157', '#d8d48b'),
  },
  {
    id: 'parlor-palm',
    name: 'Parlor Palm',
    price: 28,
    category: 'Pet-Friendly Favorites',
    tagline: 'Compact, forgiving palm for desks and shelves.',
    image: createPlantImage('Parlor Palm', '#507b58', '#b7c874'),
  },
  {
    id: 'prayer-plant',
    name: 'Prayer Plant',
    price: 24,
    category: 'Pet-Friendly Favorites',
    tagline: 'Graphic veining and leaves that fold at dusk.',
    image: createPlantImage('Prayer Plant', '#3f7447', '#df8686'),
  },
  {
    id: 'peperomia-hope',
    name: 'Peperomia Hope',
    price: 26,
    category: 'Pet-Friendly Favorites',
    tagline: 'Trailing round leaves with a gentle sculptural habit.',
    image: createPlantImage('Peperomia Hope', '#5d8754', '#b7d29d'),
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    price: 29,
    category: 'Easy-Care Classics',
    tagline: 'Vertical texture that tolerates missed waterings.',
    image: createPlantImage('Snake Plant', '#466f4f', '#d0d68d'),
  },
  {
    id: 'zz-plant',
    name: 'ZZ Plant',
    price: 34,
    category: 'Easy-Care Classics',
    tagline: 'Glossy stems that stay polished with minimal attention.',
    image: createPlantImage('ZZ Plant', '#375b44', '#9fca93'),
  },
  {
    id: 'pothos-marble-queen',
    name: 'Pothos Marble Queen',
    price: 21,
    category: 'Easy-Care Classics',
    tagline: 'Cream-splashed vines made for shelves and bookcases.',
    image: createPlantImage('Marble Queen', '#5d8d59', '#e0d6a4'),
  },
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    price: 19,
    category: 'Easy-Care Classics',
    tagline: 'Sun-loving succulent with clean geometric lines.',
    image: createPlantImage('Aloe Vera', '#6a9750', '#d5d790'),
  },
  {
    id: 'chinese-evergreen',
    name: 'Chinese Evergreen',
    price: 27,
    category: 'Easy-Care Classics',
    tagline: 'Patterned foliage that thrives in softer light.',
    image: createPlantImage('Chinese Evergreen', '#588060', '#d6aa92'),
  },
  {
    id: 'jade-plant',
    name: 'Jade Plant',
    price: 23,
    category: 'Easy-Care Classics',
    tagline: 'Compact succulent form with thick emerald leaves.',
    image: createPlantImage('Jade Plant', '#4f7f52', '#b3cf8e'),
  },
]

export const plantsByCategory = categories.reduce((groupedPlants, category) => {
  groupedPlants[category.name] = {
    description: category.description,
    items: plants.filter((plant) => plant.category === category.name),
  }

  return groupedPlants
}, {})

export const plantCatalog = plants