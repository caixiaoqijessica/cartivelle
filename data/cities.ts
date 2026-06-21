import type { City } from "@/lib/types";

const glasgowPhoto = "/Glasgow%20Kelvingrove%20Park/IMG_0747.png";

export const cities: City[] = [
  {
    slug: "glasgow",
    name: "Glasgow",
    country: "United Kingdom",
    lat: 55.8642,
    lng: -4.2518,
    visitedDate: "2024-06-12",
    heroImage: glasgowPhoto,
    journal: `Glasgow greets you with sandstone glow and park light — Kelvingrove especially, where the museum rises out of the trees like something from a storybook. The city feels generous: wide avenues, unexpected art, and rain that turns everything softly reflective.

I painted here in brief windows between showers, chasing the green of the park and the warm stone of the West End. Glasgow doesn't perform for visitors; it simply is itself, unhurried and honest.`,
    mapSpots: [
      { id: "kelvingrove", name: "Kelvingrove Park", x: 42, y: 52 },
      { id: "west-end", name: "West End", x: 38, y: 48 },
      { id: "river-clyde", name: "River Clyde", x: 55, y: 62 },
      { id: "george-square", name: "George Square", x: 52, y: 45 },
    ],
  },
  {
    slug: "edinburgh",
    name: "Edinburgh",
    country: "United Kingdom",
    lat: 55.9533,
    lng: -3.1883,
    visitedDate: "2024-06-15",
    heroImage: "https://picsum.photos/seed/edinburgh-hero/1600/900",
    journal: `Edinburgh is vertical drama — castle on the crag, closes dropping away into shadow, the Arthur's Seat silhouette always watching. Morning mist makes the Old Town feel like a watercolor left out in the rain.

Every turn offers a new composition: cobbles, chimneys, the glint of the Firth of Forth. I worked in muted greys and warm stone ochres, trying to capture a city that has been painted ten thousand times and still surprises.`,
    mapSpots: [
      { id: "castle", name: "Edinburgh Castle", x: 48, y: 38 },
      { id: "royal-mile", name: "Royal Mile", x: 52, y: 48 },
      { id: "arthurs-seat", name: "Arthur's Seat", x: 62, y: 55 },
      { id: "dean-village", name: "Dean Village", x: 32, y: 42 },
    ],
  },
  {
    slug: "aberdeen",
    name: "Aberdeen",
    country: "United Kingdom",
    lat: 57.1497,
    lng: -2.0943,
    visitedDate: "2024-07-02",
    heroImage: "https://picsum.photos/seed/aberdeen-hero/1600/900",
    journal: `They call it the Granite City, and the light here proves why — silver stone catching North Sea brightness even under grey skies. Aberdeen feels maritime and stoic, a place of long horizons and salt air.

I walked the beach at Footdee, watched fishing boats, and painted small postcards of harbour light — cool blues, granite grey, a touch of rust on the pier fittings.`,
    mapSpots: [
      { id: "footdee", name: "Footdee", x: 72, y: 58 },
      { id: "union-street", name: "Union Street", x: 48, y: 42 },
      { id: "old-town", name: "Old Aberdeen", x: 38, y: 35 },
      { id: "beach", name: "Aberdeen Beach", x: 65, y: 52 },
    ],
  },
  {
    slug: "oban",
    name: "Oban",
    country: "United Kingdom",
    lat: 56.415,
    lng: -5.4714,
    visitedDate: "2024-07-05",
    heroImage: "https://picsum.photos/seed/oban-hero/1600/900",
    journal: `Oban is a harbour town distilled to its essence — boats, seafood, hills folding into sea. The waterfront promenade at dusk is one of those scenes that practically paints itself.

I used loose cerulean washes for the bay and warm lamp light for the seafront pubs. Everything here smells of salt and wood smoke. It is the Scotland of postcards, but real.`,
    mapSpots: [
      { id: "bay", name: "Oban Bay", x: 55, y: 55 },
      { id: "mccaig", name: "McCaig's Tower", x: 42, y: 38 },
      { id: "pier", name: "North Pier", x: 62, y: 48 },
      { id: "seafront", name: "Seafront", x: 50, y: 62 },
    ],
  },
  {
    slug: "leeds",
    name: "Leeds",
    country: "United Kingdom",
    lat: 53.8008,
    lng: -1.5491,
    visitedDate: "2024-05-20",
    heroImage: "https://picsum.photos/seed/leeds-hero/1600/900",
    journal: `Leeds surprised me — a Victorian city with a modern pulse, arcades full of light and ironwork worth sketching for hours. The canals offer quiet corners away from the shopping streets.

My postcards from here lean industrial-romantic: brick, water, the amber glow of old lamps against wet pavement.`,
    mapSpots: [
      { id: "arcades", name: "Victorian Arcades", x: 48, y: 45 },
      { id: "canal", name: "Leeds Canal", x: 35, y: 58 },
      { id: "kirkgate", name: "Kirkgate Market", x: 55, y: 50 },
      { id: "city-square", name: "City Square", x: 50, y: 42 },
    ],
  },
  {
    slug: "manchester",
    name: "Manchester",
    country: "United Kingdom",
    lat: 53.4808,
    lng: -2.2426,
    visitedDate: "2024-05-22",
    heroImage: "https://picsum.photos/seed/manchester-hero/1600/900",
    journal: `Manchester wears its history openly — cotton-era warehouses reborn as galleries and cafés, canals threading through the city like memory lines. Rain is part of the palette here.

I painted the Castlefield basin at blue hour, when the water holds the sky and the brick turns deep rose. A city of makers, still making.`,
    mapSpots: [
      { id: "castlefield", name: "Castlefield", x: 38, y: 55 },
      { id: "northern-quarter", name: "Northern Quarter", x: 52, y: 42 },
      { id: "john-rylands", name: "John Rylands Library", x: 45, y: 48 },
      { id: "salford-quays", name: "Salford Quays", x: 28, y: 52 },
    ],
  },
  {
    slug: "haworth",
    name: "Haworth",
    country: "United Kingdom",
    lat: 53.8298,
    lng: -1.9486,
    visitedDate: "2024-05-18",
    heroImage: "https://picsum.photos/seed/haworth-hero/1600/900",
    journal: `Haworth climbs a hill like a Brontë novel made stone — cobbled Main Street, moorland waiting at the edge of town, a sense of literary ghostliness in the mist.

I painted the steep street in wet grey and chimney smoke, tiny figures with umbrellas. The moors above deserve their own series entirely — purple heather, endless wind.`,
    mapSpots: [
      { id: "main-street", name: "Main Street", x: 50, y: 55 },
      { id: "parsonage", name: "Brontë Parsonage", x: 45, y: 48 },
      { id: "moor", name: "Yorkshire Moors", x: 55, y: 32 },
      { id: "station", name: "Haworth Station", x: 62, y: 62 },
    ],
  },
  {
    slug: "york",
    name: "York",
    country: "United Kingdom",
    lat: 53.959,
    lng: -1.0815,
    visitedDate: "2024-05-25",
    heroImage: "https://picsum.photos/seed/york-hero/1600/900",
    journal: `York is layered time — Roman walls, medieval streets, the Minster lifting above it all like a prayer in stone. The Shambles at dusk, lit warm against blue hour sky, is irresistible to paint.

I worked slowly here, building washes for the cathedral's tracery and the crooked timber frames. Every postcard feels like a page from a history book softened by pigment.`,
    mapSpots: [
      { id: "minster", name: "York Minster", x: 48, y: 38 },
      { id: "shambles", name: "The Shambles", x: 55, y: 52 },
      { id: "walls", name: "City Walls", x: 35, y: 45 },
      { id: "ouse", name: "River Ouse", x: 42, y: 62 },
    ],
  },
  {
    slug: "knaresborough",
    name: "Knaresborough",
    country: "United Kingdom",
    lat: 54.0089,
    lng: -1.4694,
    visitedDate: "2024-05-26",
    heroImage: "https://picsum.photos/seed/knaresborough-hero/1600/900",
    journal: `Knaresborough hangs over the Nidd gorge like something improbable — the castle ruin, the rowing boats, the viaduct threading the valley. It is storybook England without trying.

I painted from the castle cliffs downward, letting the river carry the composition. Soft greens, limestone pale, a red train crossing the viaduct if you are lucky with timing.`,
    mapSpots: [
      { id: "castle", name: "Knaresborough Castle", x: 48, y: 35 },
      { id: "nidd", name: "River Nidd", x: 50, y: 58 },
      { id: "viaduct", name: "Railway Viaduct", x: 62, y: 48 },
      { id: "market", name: "Market Square", x: 42, y: 42 },
    ],
  },
  {
    slug: "dublin",
    name: "Dublin",
    country: "Ireland",
    lat: 53.3498,
    lng: -6.2603,
    visitedDate: "2024-08-10",
    heroImage: "https://picsum.photos/seed/dublin-hero/1600/900",
    journal: `Dublin is literature and laughter — Georgian doors in rainbow rows, the Liffey running through the centre, pubs that glow amber from within. It rains, of course, but the city wears it well.

I sketched St Stephen's Green and Temple Bar edges, avoiding cliché where I could while still honouring the warmth of the place. Hooker's green and burnt sienna dominate my palette here.`,
    mapSpots: [
      { id: "trinity", name: "Trinity College", x: 52, y: 52 },
      { id: "temple-bar", name: "Temple Bar", x: 58, y: 48 },
      { id: "liffey", name: "River Liffey", x: 45, y: 55 },
      { id: "phoenix-park", name: "Phoenix Park", x: 32, y: 42 },
    ],
  },
  {
    slug: "galway",
    name: "Galway",
    country: "Ireland",
    lat: 53.2707,
    lng: -9.0568,
    visitedDate: "2024-08-14",
    heroImage: "https://picsum.photos/seed/galway-hero/1600/900",
    journal: `Galway is colour and music spilling into the street — buskers on Shop Street, boats in the Claddagh, the Atlantic never far away. It feels like Ireland at its most welcoming.

I painted harbour scenes in wind-blown washes, letting white paper stand for sea spray. The light here is Atlantic light: changeable, generous, alive.`,
    mapSpots: [
      { id: "latin-quarter", name: "Latin Quarter", x: 48, y: 48 },
      { id: "claddagh", name: "The Claddagh", x: 35, y: 58 },
      { id: "salthill", name: "Salthill Promenade", x: 28, y: 52 },
      { id: "spanish-arch", name: "Spanish Arch", x: 55, y: 55 },
    ],
  },
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    lat: 48.8566,
    lng: 2.3522,
    visitedDate: "2023-09-08",
    heroImage: "https://picsum.photos/seed/paris-hero/1600/900",
    journal: `Paris is a city that understands light. Morning light on cream-colored stone. Afternoon light filtering through chestnut leaves along the Seine. The golden hour that turns every café terrace into a scene worth painting.

I spent days walking without a fixed plan — Montmartre at dawn, the Marais at lunch, the Seine at dusk. Raw sienna, French ultramarine, and quinacridone rose for the rooftops.`,
    mapSpots: [
      { id: "montmartre", name: "Montmartre", x: 38, y: 28 },
      { id: "seine", name: "Seine River", x: 50, y: 55 },
      { id: "marais", name: "Le Marais", x: 58, y: 48 },
      { id: "orsay", name: "Musée d'Orsay", x: 44, y: 52 },
    ],
  },
  {
    slug: "colmar",
    name: "Colmar",
    country: "France",
    lat: 48.0794,
    lng: 7.3585,
    visitedDate: "2023-09-12",
    heroImage: "https://picsum.photos/seed/colmar-hero/1600/900",
    journal: `Colmar is Alsace distilled — half-timber houses in crayon colours reflected in canal water, flowers everywhere, the sense that you have wandered into an illustration.

I painted Little Venice in the early morning before tour groups arrived, working quickly in small strokes. This is a town that rewards postcard-scale art — intimate, bright, perfectly framed.`,
    mapSpots: [
      { id: "little-venice", name: "Petite Venise", x: 52, y: 55 },
      { id: "old-town", name: "Old Town", x: 48, y: 42 },
      { id: "unterlinden", name: "Unterlinden Museum", x: 42, y: 48 },
      { id: "market", name: "Marché Couvert", x: 58, y: 38 },
    ],
  },
  {
    slug: "copenhagen",
    name: "Copenhagen",
    country: "Denmark",
    lat: 55.6761,
    lng: 12.5683,
    visitedDate: "2024-04-05",
    heroImage: "https://picsum.photos/seed/copenhagen-hero/1600/900",
    journal: `Copenhagen is hygge made visible — Nyhavn's coloured facades, bicycles flowing like water, harbour pools and design everywhere. The light is Nordic clear, even when cold.

I painted Nyhavn at sunset and the quiet canals of Christianshavn, using clean washes and sharp edges — a different rhythm from the softer British palette.`,
    mapSpots: [
      { id: "nyhavn", name: "Nyhavn", x: 55, y: 52 },
      { id: "roskilde", name: "Harbour", x: 48, y: 58 },
      { id: "round-tower", name: "Round Tower", x: 42, y: 42 },
      { id: "christianshavn", name: "Christianshavn", x: 62, y: 48 },
    ],
  },
  {
    slug: "malmo",
    name: "Malmö",
    country: "Sweden",
    lat: 55.605,
    lng: 13.0038,
    visitedDate: "2024-04-08",
    heroImage: "https://picsum.photos/seed/malmo-hero/1600/900",
    journal: `Malmö is bridge-connected to Denmark but distinctly Swedish — Turning Torso on the skyline, old town squares, the Øresund glittering beside it. Windy, bright, open.

I painted the waterfront and Lilla Torg cobbles, keeping the palette cool: cobalt sky, warm saffron buildings, silver water.`,
    mapSpots: [
      { id: "turning-torso", name: "Turning Torso", x: 62, y: 35 },
      { id: "lilla-torg", name: "Lilla Torg", x: 48, y: 48 },
      { id: "oresund", name: "Øresund", x: 55, y: 62 },
      { id: "old-town", name: "Gamla Staden", x: 42, y: 42 },
    ],
  },
  {
    slug: "prague",
    name: "Prague",
    country: "Czech Republic",
    lat: 50.0755,
    lng: 14.4378,
    visitedDate: "2024-02-14",
    heroImage: "https://picsum.photos/seed/prague-hero/1600/900",
    journal: `Prague is Gothic and Baroque layered over cobblestones — Charles Bridge at misty dawn, the Castle on the hill, astronomical clocks and spires piercing soft winter sky.

I painted in February greys warmed by café windows and tram lights. The city feels like a fairy tale that knows it — and does not mind.`,
    mapSpots: [
      { id: "charles-bridge", name: "Charles Bridge", x: 52, y: 55 },
      { id: "castle", name: "Prague Castle", x: 38, y: 32 },
      { id: "old-town", name: "Old Town Square", x: 55, y: 48 },
      { id: "vitava", name: "Vltava River", x: 48, y: 62 },
    ],
  },
  {
    slug: "vienna",
    name: "Vienna",
    country: "Austria",
    lat: 48.2082,
    lng: 16.3738,
    visitedDate: "2024-02-18",
    heroImage: "https://picsum.photos/seed/vienna-hero/1600/900",
    journal: `Vienna is imperial elegance softened by coffee-house warmth — palaces and horse carriages, yes, but also quiet streets where Sachertorte crumbs fall on marble tables.

I painted St Stephen's Cathedral and the Danube canal, using warm umbers and gold ochre. A city that asks you to sit down, slow down, and look properly.`,
    mapSpots: [
      { id: "stephens", name: "St Stephen's Cathedral", x: 52, y: 45 },
      { id: "ring", name: "Ringstrasse", x: 48, y: 52 },
      { id: "belvedere", name: "Belvedere", x: 62, y: 58 },
      { id: "naschmarkt", name: "Naschmarkt", x: 38, y: 55 },
    ],
  },
  {
    slug: "krakow",
    name: "Kraków",
    country: "Poland",
    lat: 50.0647,
    lng: 19.945,
    visitedDate: "2024-01-20",
    heroImage: "https://picsum.photos/seed/krakow-hero/1600/900",
    journal: `Kraków carries history gently — the Main Square at night, cloth hall glowing, Wawel Castle watching over the Vistula. There is resilience in the beauty here.

I painted the square in snow-light and the Kazimierz district in afternoon amber. Colours feel saturated against white winter — ultramarine shadows, warm lamp gold.`,
    mapSpots: [
      { id: "main-square", name: "Main Square", x: 50, y: 48 },
      { id: "wawel", name: "Wawel Castle", x: 42, y: 58 },
      { id: "kazimierz", name: "Kazimierz", x: 58, y: 55 },
      { id: "planty", name: "Planty Park", x: 45, y: 42 },
    ],
  },
  {
    slug: "wroclaw",
    name: "Wrocław",
    country: "Poland",
    lat: 51.1079,
    lng: 17.0385,
    visitedDate: "2024-01-22",
    heroImage: "https://picsum.photos/seed/wroclaw-hero/1600/900",
    journal: `Wrocław is the city of dwarfs and bridges — over a hundred of each, it seems. Island marketplaces, Gothic spires, the Oder reflecting everything twice.

I hunted dwarf statues between sketching sessions and painted the Market Square in crisp winter air. Whimsical and grand at once — a combination that suits watercolour perfectly.`,
    mapSpots: [
      { id: "market-square", name: "Market Square", x: 50, y: 48 },
      { id: "cathedral", name: "Cathedral Island", x: 55, y: 38 },
      { id: "odra", name: "River Oder", x: 42, y: 62 },
      { id: "university", name: "University Quarter", x: 38, y: 52 },
    ],
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    lat: 35.0116,
    lng: 135.7681,
    visitedDate: "2024-10-18",
    heroImage: "https://picsum.photos/seed/kyoto-hero/1600/900",
    journal: `Kyoto is Japan at its most contemplative — torii gates threading through forest, tea houses hidden behind bamboo, geisha districts that seem to exist outside time.

I painted Fushimi Inari at dawn and the Philosopher's Path in autumn gold. Every postcard from Kyoto carries vermillion and moss green — colours that feel ancient and alive at once.`,
    mapSpots: [
      { id: "fushimi", name: "Fushimi Inari", x: 62, y: 55 },
      { id: "arashiyama", name: "Arashiyama", x: 28, y: 42 },
      { id: "gion", name: "Gion District", x: 55, y: 48 },
      { id: "philosopher", name: "Philosopher's Path", x: 48, y: 38 },
    ],
  },
  {
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    lat: 35.6762,
    lng: 139.6503,
    visitedDate: "2024-10-22",
    heroImage: "https://picsum.photos/seed/tokyo-hero/1600/900",
    journal: `Tokyo is contrast made visible — ancient temples beside neon-lit towers, quiet gardens hidden behind busy intersections, the precision of a tea ceremony in a city that never truly sleeps.

I came for the autumn colours and stayed for the details: paper lanterns at indigo dusk, shop windows arranged with care, rain on umbrella fabric in Shinjuku. Bold cerulean and lamp black for night scenes; salt texture for cherry blossom petals.`,
    mapSpots: [
      { id: "shinjuku", name: "Shinjuku", x: 42, y: 38 },
      { id: "sensoji", name: "Senso-ji Temple", x: 72, y: 42 },
      { id: "shibuya", name: "Shibuya", x: 48, y: 58 },
      { id: "ueno", name: "Ueno Park", x: 62, y: 35 },
    ],
  },
  {
    slug: "nagoya",
    name: "Nagoya",
    country: "Japan",
    lat: 35.1815,
    lng: 136.9066,
    visitedDate: "2024-10-20",
    heroImage: "https://picsum.photos/seed/nagoya-hero/1600/900",
    journal: `Nagoya sits between Tokyo and Kyoto with its own quiet confidence — a castle rebuilt in gold and green, broad boulevards, and a food culture that rewards the curious.

I sketched Nagoya Castle and the canal district at sunset, working in warm greys and gold leaf accents. A transit city that became a destination in its own right.`,
    mapSpots: [
      { id: "castle", name: "Nagoya Castle", x: 50, y: 42 },
      { id: "sakae", name: "Sakae District", x: 48, y: 52 },
      { id: "atsuta", name: "Atsuta Shrine", x: 58, y: 58 },
      { id: "canal", name: "Canal District", x: 38, y: 48 },
    ],
  },
  {
    slug: "nara",
    name: "Nara",
    country: "Japan",
    lat: 34.6851,
    lng: 135.8048,
    visitedDate: "2024-10-19",
    heroImage: "https://picsum.photos/seed/nara-hero/1600/900",
    journal: `Nara is deer and temples in parkland — Todai-ji's great Buddha, stone lanterns lining forest paths, tame deer bowing for crackers in the morning mist.

I painted the lantern corridor at Kasuga Taisha and deer in Nara Park with soft sepia and temple vermillion. Small city, immense calm.`,
    mapSpots: [
      { id: "todaiji", name: "Todai-ji", x: 48, y: 45 },
      { id: "nara-park", name: "Nara Park", x: 52, y: 52 },
      { id: "kasuga", name: "Kasuga Taisha", x: 58, y: 38 },
      { id: "kofukuji", name: "Kōfuku-ji", x: 42, y: 55 },
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    country: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
    visitedDate: "2024-11-08",
    heroImage: "https://picsum.photos/seed/singapore-hero/1600/900",
    journal: `Singapore is tropical modernity — Gardens by the Bay glowing at night, shophouses in pastel rows, hawker centres full of steam and spice.

I painted Marina Bay at blue hour and the colourful houses of Joo Chiat, using saturated greens and teals that feel uniquely Southeast Asian. Clean, humid, luminous.`,
    mapSpots: [
      { id: "marina-bay", name: "Marina Bay", x: 55, y: 58 },
      { id: "gardens", name: "Gardens by the Bay", x: 62, y: 52 },
      { id: "chinatown", name: "Chinatown", x: 42, y: 48 },
      { id: "joo-chiat", name: "Joo Chiat", x: 68, y: 42 },
    ],
  },
  {
    slug: "ho-chi-minh",
    name: "Ho Chi Minh City",
    country: "Vietnam",
    lat: 10.8231,
    lng: 106.6297,
    visitedDate: "2024-11-12",
    heroImage: "https://picsum.photos/seed/ho-chi-minh-hero/1600/900",
    journal: `Ho Chi Minh City moves at motorbike speed — a river of scooters, coffee dripping through phin filters, French colonial balconies draped in bougainvillea.

I painted Ben Thanh Market at dawn and the Saigon River at sunset, working fast in hot-weather washes. Chaos and beauty intertwined on every corner.`,
    mapSpots: [
      { id: "ben-thanh", name: "Ben Thanh Market", x: 48, y: 50 },
      { id: "notre-dame", name: "Notre-Dame Cathedral", x: 52, y: 45 },
      { id: "district-one", name: "District 1", x: 50, y: 42 },
      { id: "saigon-river", name: "Saigon River", x: 58, y: 62 },
    ],
  },
  {
    slug: "hanoi",
    name: "Hanoi",
    country: "Vietnam",
    lat: 21.0285,
    lng: 105.8542,
    visitedDate: "2024-11-15",
    heroImage: "https://picsum.photos/seed/hanoi-hero/1600/900",
    journal: `Hanoi is old quarter labyrinth and lake-side calm — Hoàn Kiếm at misty morning, pho steam rising on every block, the Train Street defying logic and physics.

I painted the Old Quarter from a balcony and the lake at golden hour, using French ultramarine and warm ochre. A city that rewards patience and early mornings.`,
    mapSpots: [
      { id: "old-quarter", name: "Old Quarter", x: 52, y: 48 },
      { id: "hoan-kiem", name: "Hoàn Kiếm Lake", x: 48, y: 52 },
      { id: "train-street", name: "Train Street", x: 58, y: 42 },
      { id: "temple", name: "Temple of Literature", x: 38, y: 45 },
    ],
  },
  {
    slug: "shanghai",
    name: "Shanghai",
    country: "China",
    lat: 31.2304,
    lng: 121.4737,
    visitedDate: "2025-01-10",
    heroImage: "https://picsum.photos/seed/shanghai-hero/1600/900",
    journal: `Shanghai is the future dressed in Art Deco — the Bund's colonial facades facing Pudong's sci-fi skyline across the Huangpu River.

I painted the skyline at night in indigo and gold, and the French Concession's plane trees in afternoon light. Scale here is overwhelming; watercolour helps make it intimate.`,
    mapSpots: [
      { id: "bund", name: "The Bund", x: 55, y: 52 },
      { id: "pudong", name: "Pudong Skyline", x: 62, y: 48 },
      { id: "french-concession", name: "French Concession", x: 38, y: 45 },
      { id: "yu-garden", name: "Yu Garden", x: 48, y: 58 },
    ],
  },
  {
    slug: "hangzhou",
    name: "Hangzhou",
    country: "China",
    lat: 30.2741,
    lng: 120.1551,
    visitedDate: "2025-01-12",
    heroImage: "https://picsum.photos/seed/hangzhou-hero/1600/900",
    journal: `Hangzhou is West Lake poetry made landscape — willows trailing in water, pagodas on hillsides, mist that turns the lake into a Song dynasty painting.

I painted West Lake at dawn and the causeways in soft horizontal washes. Marco Polo called it the finest city on earth; I call it the finest subject for a postcard.`,
    mapSpots: [
      { id: "west-lake", name: "West Lake", x: 42, y: 55 },
      { id: "leifeng", name: "Leifeng Pagoda", x: 38, y: 48 },
      { id: "lingyin", name: "Lingyin Temple", x: 55, y: 38 },
      { id: "causeway", name: "Su Causeway", x: 48, y: 52 },
    ],
  },
  {
    slug: "fuzhou",
    name: "Fuzhou",
    country: "China",
    lat: 26.0745,
    lng: 119.2965,
    visitedDate: "2025-01-14",
    heroImage: "https://picsum.photos/seed/fuzhou-hero/1600/900",
    journal: `Fuzhou is tea and river light — the Min River winding through the city, Sanfang Qixiang's ancient lanes, jasmine tea scent on every corner.

Less visited than Beijing or Shanghai, Fuzhou offered quiet sketching and unexpected warmth. I painted the old lanes and river bridges in humid greens and stone grey.`,
    mapSpots: [
      { id: "sanfang", name: "Sanfang Qixiang", x: 48, y: 48 },
      { id: "min-river", name: "Min River", x: 55, y: 58 },
      { id: "gu-mountain", name: "Gu Mountain", x: 38, y: 38 },
      { id: "hot-springs", name: "Hot Spring Park", x: 52, y: 42 },
    ],
  },
  {
    slug: "beijing",
    name: "Beijing",
    country: "China",
    lat: 39.9042,
    lng: 116.4074,
    visitedDate: "2025-01-08",
    heroImage: "https://picsum.photos/seed/beijing-hero/1600/900",
    journal: `Beijing is imperial scale — the Forbidden City's vermillion walls, hutongs disappearing between towers, the Great Wall on the horizon like a brushstroke on a ridge.

I painted hutong life at dawn and Jingshan Park views over the Forbidden City. Winter light here is crisp and dry; colours stay sharp on the paper.`,
    mapSpots: [
      { id: "forbidden-city", name: "Forbidden City", x: 52, y: 48 },
      { id: "tiananmen", name: "Tiananmen Square", x: 48, y: 52 },
      { id: "hutongs", name: "Hutong Alleys", x: 42, y: 42 },
      { id: "jingshan", name: "Jingshan Park", x: 55, y: 38 },
    ],
  },
  {
    slug: "nanjing",
    name: "Nanjing",
    country: "China",
    lat: 32.0603,
    lng: 118.7969,
    visitedDate: "2025-01-16",
    heroImage: "https://picsum.photos/seed/nanjing-hero/1600/900",
    journal: `Nanjing is history layered on the Yangtze — Ming dynasty walls, plum blossoms in winter, the river wide and brown carrying centuries southward.

I painted the city wall at sunset and Xuanwu Lake in morning mist. A former capital that feels reflective rather than monumental — suited to quiet watercolour study.`,
    mapSpots: [
      { id: "city-wall", name: "Ming City Wall", x: 48, y: 42 },
      { id: "xuanwu", name: "Xuanwu Lake", x: 42, y: 38 },
      { id: "confucius", name: "Confucius Temple", x: 55, y: 55 },
      { id: "yangtze", name: "Yangtze River", x: 38, y: 62 },
    ],
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    country: "United States",
    lat: 34.0522,
    lng: -118.2437,
    visitedDate: "2024-09-05",
    heroImage: "https://picsum.photos/seed/los-angeles-hero/1600/900",
    journal: `Los Angeles is light without apology — golden hour that lasts an hour, palm silhouettes against hazy blue, the Pacific always somewhere nearby.

I painted Griffith Observatory views and Venice Beach at sunset, working in warm cadmium yellow and cerulean. A city that looks best when the sun is low and the air turns soft.`,
    mapSpots: [
      { id: "griffith", name: "Griffith Observatory", x: 48, y: 38 },
      { id: "venice", name: "Venice Beach", x: 32, y: 55 },
      { id: "hollywood", name: "Hollywood Hills", x: 52, y: 42 },
      { id: "santa-monica", name: "Santa Monica Pier", x: 28, y: 52 },
    ],
  },
  {
    slug: "las-vegas",
    name: "Las Vegas",
    country: "United States",
    lat: 36.1699,
    lng: -115.1398,
    visitedDate: "2024-09-08",
    heroImage: "https://picsum.photos/seed/las-vegas-hero/1600/900",
    journal: `Las Vegas is neon made architecture — the Strip at night is a watercolor challenge of impossible colour, fountains and desert sky, the surreal stacked beside the ordinary.

I painted the Strip from a hotel window at blue hour and Red Rock Canyon in morning clarity — ochre stone against impossible city glow. Surrealism in pigment.`,
    mapSpots: [
      { id: "strip", name: "The Strip", x: 52, y: 52 },
      { id: "fremont", name: "Fremont Street", x: 58, y: 45 },
      { id: "bellagio", name: "Bellagio Fountains", x: 48, y: 55 },
      { id: "red-rock", name: "Red Rock Canyon", x: 35, y: 38 },
    ],
  },
  {
    slug: "new-york",
    name: "New York",
    country: "United States",
    lat: 40.7128,
    lng: -74.006,
    visitedDate: "2024-09-12",
    heroImage: "https://picsum.photos/seed/new-york-hero/1600/900",
    journal: `New York is vertical energy — yellow cabs, steam rising from subway grates, the skyline from Brooklyn Bridge at dusk. Every block is a composition waiting to happen.

I painted Central Park in autumn ochre and the Manhattan skyline from DUMBO, using Payne's grey for the river and warm lamp light for the windows. The city that never stops moving — but pauses beautifully at golden hour.`,
    mapSpots: [
      { id: "central-park", name: "Central Park", x: 48, y: 42 },
      { id: "brooklyn-bridge", name: "Brooklyn Bridge", x: 62, y: 55 },
      { id: "times-square", name: "Times Square", x: 52, y: 48 },
      { id: "dumbo", name: "DUMBO", x: 68, y: 52 },
    ],
  },
  {
    slug: "tenerife",
    name: "Tenerife",
    country: "Spain",
    lat: 28.2916,
    lng: -16.6291,
    visitedDate: "2024-02-20",
    heroImage: "https://picsum.photos/seed/tenerife-hero/1600/900",
    journal: `Tenerife is Atlantic light on volcanic stone — Teide rising above the clouds, banana plantations on terraced hillsides, black sand beaches that feel otherworldly.

I painted Mount Teide from La Orotava and coastal villages in saturated blues and volcanic grey. The Canary Islands hold a palette unlike anywhere else in Europe — bold, sun-bleached, alive.`,
    mapSpots: [
      { id: "teide", name: "Mount Teide", x: 48, y: 35 },
      { id: "la-orotava", name: "La Orotava", x: 42, y: 48 },
      { id: "santa-cruz", name: "Santa Cruz", x: 58, y: 55 },
      { id: "masca", name: "Masca Valley", x: 32, y: 42 },
    ],
  },
  {
    slug: "perth",
    name: "Perth",
    country: "United Kingdom",
    lat: 56.395,
    lng: -3.4308,
    visitedDate: "2024-07-10",
    heroImage: "https://picsum.photos/seed/perth-scotland-hero/1600/900",
    journal: `Perth sits on the Tay with quiet Scottish grace — a compact city of stone and river light, Scone Palace nearby, the Highlands beginning just beyond the horizon.

Not to be confused with its Australian namesake, this Perth is gentle: salmon-coloured sandstone, the Tay sweeping wide, cafés along the waterfront. I painted the city from Kinnoull Hill in soft grey-green washes.`,
    mapSpots: [
      { id: "tay", name: "River Tay", x: 52, y: 55 },
      { id: "kinnoull", name: "Kinnoull Hill", x: 45, y: 38 },
      { id: "scone", name: "Scone Palace", x: 58, y: 42 },
      { id: "high-street", name: "High Street", x: 48, y: 48 },
    ],
  },
  {
    slug: "grand-canyon",
    name: "Grand Canyon",
    country: "United States",
    lat: 36.0544,
    lng: -112.1401,
    visitedDate: "2024-09-10",
    heroImage: "https://picsum.photos/seed/grand-canyon-hero/1600/900",
    journal: `The Grand Canyon is scale that humbles pigment — layers of red and ochre descending into shadow, the Colorado River a silver thread a mile below, light shifting the walls hour by hour.

No photograph prepares you. I painted from the South Rim at sunrise and sunset, layering transparent washes of burnt sienna, quinacridone rose, and deep ultramarine for the depths. Some places demand watercolour because only layers can suggest the depth.`,
    mapSpots: [
      { id: "south-rim", name: "South Rim", x: 50, y: 48 },
      { id: "mather-point", name: "Mather Point", x: 55, y: 42 },
      { id: "desert-view", name: "Desert View", x: 62, y: 52 },
      { id: "colorado", name: "Colorado River", x: 48, y: 62 },
    ],
  },
  {
    slug: "antelope-canyon",
    name: "Antelope Canyon",
    country: "United States",
    lat: 36.8619,
    lng: -111.3743,
    visitedDate: "2024-09-11",
    heroImage: "https://picsum.photos/seed/antelope-canyon-hero/1600/900",
    journal: `Antelope Canyon is light carved into stone — narrow slot corridors, beams of sun falling like solid gold through dust, walls flowing in curves that seem impossible.

Upper Antelope at midday is a pilgrimage of photographers for good reason. I painted the light beams in quinacridone gold and purple shadow, letting wet pigment run to echo the sandstone's own fluid lines. Nature's cathedral.`,
    mapSpots: [
      { id: "upper", name: "Upper Antelope", x: 52, y: 48 },
      { id: "lower", name: "Lower Antelope", x: 45, y: 55 },
      { id: "light-beam", name: "Light Beam Hall", x: 55, y: 42 },
      { id: "page", name: "Page, Arizona", x: 48, y: 38 },
    ],
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    lat: 25.2048,
    lng: 55.2708,
    visitedDate: "2024-12-05",
    heroImage: "https://picsum.photos/seed/dubai-hero/1600/900",
    journal: `Dubai is ambition rendered in glass and light — Burj Khalifa piercing haze, the Marina reflecting towers at dusk, old creek wind towers beside futuristic metro lines.

I painted the skyline from Dubai Frame at golden hour and the Al Fahidi quarter in warm ochre and teal shadows. A city that feels like the future sketched in pencil — then painted in bold.`,
    mapSpots: [
      { id: "burj-khalifa", name: "Burj Khalifa", x: 48, y: 38 },
      { id: "marina", name: "Dubai Marina", x: 42, y: 55 },
      { id: "al-fahidi", name: "Al Fahidi", x: 58, y: 48 },
      { id: "dubai-frame", name: "Dubai Frame", x: 52, y: 42 },
    ],
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    country: "United Arab Emirates",
    lat: 24.4539,
    lng: 54.3773,
    visitedDate: "2024-12-08",
    heroImage: "https://picsum.photos/seed/abu-dhabi-hero/1600/900",
    journal: `Abu Dhabi moves at a different pace than Dubai — wide corniches, the Sheikh Zayed Mosque in blinding white and gold, desert meeting sea along the Corniche.

I painted the mosque at dusk when the domes turn lavender and the minarets glow. Quiet grandeur — watercolour suits this city; it softens the scale into something human.`,
    mapSpots: [
      { id: "mosque", name: "Sheikh Zayed Mosque", x: 52, y: 48 },
      { id: "corniche", name: "Corniche", x: 48, y: 58 },
      { id: "louvre", name: "Louvre Abu Dhabi", x: 38, y: 52 },
      { id: "saadiyat", name: "Saadiyat Island", x: 55, y: 42 },
    ],
  },
];
