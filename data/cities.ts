import type { City } from "@/lib/types";

export const cities: Omit<City, "mapSpots" | "routeStops">[] = [
  {
    slug: "glasgow",
    name: "Glasgow",
    country: "United Kingdom",
    lat: 55.8642,
    lng: -4.2518,
    visitedDate: "2026-05-22",
    heroImage: "/heroes/glasgow.webp",
    journal: `Glasgow greets you with sandstone glow and park light — Kelvingrove especially, where the museum rises out of the trees like something from a storybook. The city feels generous: wide avenues, unexpected art, and rain that turns everything softly reflective.

I painted here in brief windows between showers, chasing the green of the park and the warm stone of the West End. Glasgow doesn't perform for visitors; it simply is itself, unhurried and honest.`,
  },
  {
    slug: "highlands",
    name: "The Highlands",
    country: "United Kingdom",
    lat: 56.77,
    lng: -5.25,
    visitedDate: "2026-05-23",
    heroImage: "/heroes/highlands.webp",
    journal: `One long day north of Glasgow, out to Glen Coe and then on to Glenfinnan.

At Glenfinnan the curved viaduct is the one the steam train crosses in the Harry Potter films, and a steam train still runs over it in summer.`,
  },
  {
    slug: "edinburgh",
    name: "Edinburgh",
    country: "United Kingdom",
    lat: 55.9533,
    lng: -3.1883,
    visitedDate: "2026-05-25",
    heroImage: "/heroes/edinburgh.webp",
    journal: `Edinburgh is vertical drama — castle on the crag, closes dropping away into shadow, the Arthur's Seat silhouette always watching. Morning mist makes the Old Town feel like a watercolor left out in the rain.

Every turn offers a new composition: cobbles, chimneys, the glint of the Firth of Forth. I worked in muted greys and warm stone ochres, trying to capture a city that has been painted ten thousand times and still surprises.`,
  },
  {
    slug: "leeds",
    name: "Leeds",
    country: "United Kingdom",
    lat: 53.8008,
    lng: -1.5491,
    visitedDate: "2026-05-26",
    heroImage: "/heroes/leeds.webp",
    journal: `Leeds surprised me — a Victorian city with a modern pulse, arcades full of light and ironwork worth sketching for hours. The canals offer quiet corners away from the shopping streets.

My postcards from here lean industrial-romantic: brick, water, the amber glow of old lamps against wet pavement.`,
  },
  {
    slug: "knaresborough",
    name: "Knaresborough",
    country: "United Kingdom",
    lat: 54.0089,
    lng: -1.4694,
    visitedDate: "2026-05-27",
    heroImage: "/heroes/knaresborough.webp",
    journal: `Knaresborough hangs over the Nidd gorge like something improbable — the castle ruin, the rowing boats, the viaduct threading the valley. It is storybook England without trying.

I painted from the castle cliffs downward, letting the river carry the composition. Soft greens, limestone pale, a red train crossing the viaduct if you are lucky with timing.`,
  },
  {
    slug: "york",
    name: "York",
    country: "United Kingdom",
    lat: 53.959,
    lng: -1.0815,
    visitedDate: "2026-05-28",
    heroImage: "/heroes/york.webp",
    journal: `York is layered time — Roman walls, medieval streets, the Minster lifting above it all like a prayer in stone. The Shambles at dusk, lit warm against blue hour sky, is irresistible to paint.

I worked slowly here, building washes for the cathedral's tracery and the crooked timber frames. Every postcard feels like a page from a history book softened by pigment.`,
  },
  {
    slug: "haworth",
    name: "Haworth",
    country: "United Kingdom",
    lat: 53.8298,
    lng: -1.9486,
    visitedDate: "2026-05-29",
    heroImage: "/heroes/haworth.webp",
    journal: `Haworth climbs a hill like a Brontë novel made stone — cobbled Main Street, moorland waiting at the edge of town, a sense of literary ghostliness in the mist.

I painted the steep street in wet grey and chimney smoke, tiny figures with umbrellas. The moors above deserve their own series entirely — purple heather, endless wind.`,
  },
  {
    slug: "london",
    name: "London",
    country: "United Kingdom",
    lat: 51.5072,
    lng: -0.1276,
    visitedDate: "2026-05-30",
    heroImage: "/heroes/london.webp",
    journal: `London was the last week of the trip: seven nights, a museum almost every day and two day trips out.

The British Museum and the National Gallery, the Natural History Museum and the V&A, the City from the free Lookout and then the Museum of the Home. One night went to pool instead: the UK Open final in Brentwood, where Joshua Filler won the title 13–1.`,
  },
  {
    slug: "oxford",
    name: "Oxford",
    country: "United Kingdom",
    lat: 51.752,
    lng: -1.2577,
    visitedDate: "2026-06-01",
    heroImage: "/heroes/oxford.webp",
    journal: `A day trip from London to Oxford, for dinosaurs and the Great Hall.

The Museum of Natural History keeps its skeletons under a Victorian glass roof, and the Great Hall at Christ Church is the college dining hall behind the one at Hogwarts in the films.`,
  },
  {
    slug: "cotswolds",
    name: "The Cotswolds",
    country: "United Kingdom",
    lat: 51.8841,
    lng: -1.7573,
    visitedDate: "2026-06-03",
    heroImage: "/heroes/cotswolds.webp",
    journal: `A day out of London into the Cotswolds, among villages of honey-coloured stone.

Bourton-on-the-Water, sometimes called the Venice of the Cotswolds, is where the River Windrush runs shallow through the village under low stone bridges.`,
  },
  {
    slug: "aberdeen",
    name: "Aberdeen",
    country: "United Kingdom",
    lat: 57.1497,
    lng: -2.0943,
    visitedDate: "2024-07-02",
    heroImage: "/heroes/aberdeen.webp",
    journal: `They call it the Granite City, and the light here proves why — silver stone catching North Sea brightness even under grey skies. Aberdeen feels maritime and stoic, a place of long horizons and salt air.

I walked the beach at Footdee, watched fishing boats, and painted small postcards of harbour light — cool blues, granite grey, a touch of rust on the pier fittings.`,
  },
  {
    slug: "oban",
    name: "Oban",
    country: "United Kingdom",
    lat: 56.415,
    lng: -5.4714,
    visitedDate: "2024-07-05",
    heroImage: "/heroes/oban.webp",
    journal: `Oban is a harbour town distilled to its essence — boats, seafood, hills folding into sea. The waterfront promenade at dusk is one of those scenes that practically paints itself.

I used loose cerulean washes for the bay and warm lamp light for the seafront pubs. Everything here smells of salt and wood smoke. It is the Scotland of postcards, but real.`,
  },
  {
    slug: "manchester",
    name: "Manchester",
    country: "United Kingdom",
    lat: 53.4808,
    lng: -2.2426,
    visitedDate: "2024-05-22",
    heroImage: "/heroes/manchester.webp",
    journal: `Manchester wears its history openly — cotton-era warehouses reborn as galleries and cafés, canals threading through the city like memory lines. Rain is part of the palette here.

I painted the Castlefield basin at blue hour, when the water holds the sky and the brick turns deep rose. A city of makers, still making.`,
  },
  {
    slug: "perth",
    name: "Perth",
    country: "United Kingdom",
    lat: 56.395,
    lng: -3.4308,
    visitedDate: "2024-07-10",
    heroImage: "/heroes/perth.webp",
    journal: `Perth sits on the Tay with quiet Scottish grace — a compact city of stone and river light, Scone Palace nearby, the Highlands beginning just beyond the horizon.

Not to be confused with its Australian namesake, this Perth is gentle: salmon-coloured sandstone, the Tay sweeping wide, cafés along the waterfront. I painted the city from Kinnoull Hill in soft grey-green washes.`,
  },
  {
    slug: "dublin",
    name: "Dublin",
    country: "Ireland",
    lat: 53.3498,
    lng: -6.2603,
    visitedDate: "2024-08-10",
    heroImage: "/heroes/dublin.webp",
    journal: `Dublin is literature and laughter — Georgian doors in rainbow rows, the Liffey running through the centre, pubs that glow amber from within. It rains, of course, but the city wears it well.

I sketched St Stephen's Green and Temple Bar edges, avoiding cliché where I could while still honouring the warmth of the place. Hooker's green and burnt sienna dominate my palette here.`,
  },
  {
    slug: "galway",
    name: "Galway",
    country: "Ireland",
    lat: 53.2707,
    lng: -9.0568,
    visitedDate: "2024-08-14",
    heroImage: "/heroes/galway.webp",
    journal: `Galway is colour and music spilling into the street — buskers on Shop Street, boats in the Claddagh, the Atlantic never far away. It feels like Ireland at its most welcoming.

I painted harbour scenes in wind-blown washes, letting white paper stand for sea spray. The light here is Atlantic light: changeable, generous, alive.`,
  },
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    lat: 48.8566,
    lng: 2.3522,
    visitedDate: "2023-09-08",
    heroImage: "/heroes/paris.webp",
    journal: `Paris is a city that understands light. Morning light on cream-colored stone. Afternoon light filtering through chestnut leaves along the Seine. The golden hour that turns every café terrace into a scene worth painting.

I spent days walking without a fixed plan — Montmartre at dawn, the Marais at lunch, the Seine at dusk. Raw sienna, French ultramarine, and quinacridone rose for the rooftops.`,
  },
  {
    slug: "colmar",
    name: "Colmar",
    country: "France",
    lat: 48.0794,
    lng: 7.3585,
    visitedDate: "2023-09-12",
    heroImage: "/heroes/colmar.webp",
    journal: `Colmar is Alsace distilled — half-timber houses in crayon colours reflected in canal water, flowers everywhere, the sense that you have wandered into an illustration.

I painted Little Venice in the early morning before tour groups arrived, working quickly in small strokes. This is a town that rewards postcard-scale art — intimate, bright, perfectly framed.`,
  },
  {
    slug: "copenhagen",
    name: "Copenhagen",
    country: "Denmark",
    lat: 55.6761,
    lng: 12.5683,
    visitedDate: "2024-04-05",
    heroImage: "/heroes/copenhagen.webp",
    journal: `Copenhagen is hygge made visible — Nyhavn's coloured facades, bicycles flowing like water, harbour pools and design everywhere. The light is Nordic clear, even when cold.

I painted Nyhavn at sunset and the quiet canals of Christianshavn, using clean washes and sharp edges — a different rhythm from the softer British palette.`,
  },
  {
    slug: "malmo",
    name: "Malmö",
    country: "Sweden",
    lat: 55.605,
    lng: 13.0038,
    visitedDate: "2024-04-08",
    heroImage: "/heroes/malmo.webp",
    journal: `Malmö is bridge-connected to Denmark but distinctly Swedish — Turning Torso on the skyline, old town squares, the Øresund glittering beside it. Windy, bright, open.

I painted the waterfront and Lilla Torg cobbles, keeping the palette cool: cobalt sky, warm saffron buildings, silver water.`,
  },
  {
    slug: "prague",
    name: "Prague",
    country: "Czech Republic",
    lat: 50.0755,
    lng: 14.4378,
    visitedDate: "2024-02-14",
    heroImage: "/heroes/prague.webp",
    journal: `Prague is Gothic and Baroque layered over cobblestones — Charles Bridge at misty dawn, the Castle on the hill, astronomical clocks and spires piercing soft winter sky.

I painted in February greys warmed by café windows and tram lights. The city feels like a fairy tale that knows it — and does not mind.`,
  },
  {
    slug: "vienna",
    name: "Vienna",
    country: "Austria",
    lat: 48.2082,
    lng: 16.3738,
    visitedDate: "2024-02-18",
    heroImage: "/heroes/vienna.webp",
    journal: `Vienna is imperial elegance softened by coffee-house warmth — palaces and horse carriages, yes, but also quiet streets where Sachertorte crumbs fall on marble tables.

I painted St Stephen's Cathedral and the Danube canal, using warm umbers and gold ochre. A city that asks you to sit down, slow down, and look properly.`,
  },
  {
    slug: "krakow",
    name: "Kraków",
    country: "Poland",
    lat: 50.0647,
    lng: 19.945,
    visitedDate: "2024-01-20",
    heroImage: "/heroes/krakow.webp",
    journal: `Kraków carries history gently — the Main Square at night, cloth hall glowing, Wawel Castle watching over the Vistula. There is resilience in the beauty here.

I painted the square in snow-light and the Kazimierz district in afternoon amber. Colours feel saturated against white winter — ultramarine shadows, warm lamp gold.`,
  },
  {
    slug: "wroclaw",
    name: "Wrocław",
    country: "Poland",
    lat: 51.1079,
    lng: 17.0385,
    visitedDate: "2024-01-22",
    heroImage: "/heroes/wroclaw.webp",
    journal: `Wrocław is the city of dwarfs and bridges — over a hundred of each, it seems. Island marketplaces, Gothic spires, the Oder reflecting everything twice.

I hunted dwarf statues between sketching sessions and painted the Market Square in crisp winter air. Whimsical and grand at once — a combination that suits watercolour perfectly.`,
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    lat: 35.0116,
    lng: 135.7681,
    visitedDate: "2024-10-18",
    heroImage: "/heroes/kyoto.webp",
    journal: `Kyoto is Japan at its most contemplative — torii gates threading through forest, tea houses hidden behind bamboo, geisha districts that seem to exist outside time.

I painted Fushimi Inari at dawn and the Philosopher's Path in autumn gold. Every postcard from Kyoto carries vermillion and moss green — colours that feel ancient and alive at once.`,
  },
  {
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    lat: 35.6762,
    lng: 139.6503,
    visitedDate: "2024-10-22",
    heroImage: "/heroes/tokyo.webp",
    journal: `Tokyo is contrast made visible — ancient temples beside neon-lit towers, quiet gardens hidden behind busy intersections, the precision of a tea ceremony in a city that never truly sleeps.

I came for the autumn colours and stayed for the details: paper lanterns at indigo dusk, shop windows arranged with care, rain on umbrella fabric in Shinjuku. Bold cerulean and lamp black for night scenes; salt texture for cherry blossom petals.`,
  },
  {
    slug: "nagoya",
    name: "Nagoya",
    country: "Japan",
    lat: 35.1815,
    lng: 136.9066,
    visitedDate: "2024-10-20",
    heroImage: "/heroes/nagoya.webp",
    journal: `Nagoya sits between Tokyo and Kyoto with its own quiet confidence — a castle rebuilt in gold and green, broad boulevards, and a food culture that rewards the curious.

I sketched Nagoya Castle and the canal district at sunset, working in warm greys and gold leaf accents. A transit city that became a destination in its own right.`,
  },
  {
    slug: "nara",
    name: "Nara",
    country: "Japan",
    lat: 34.6851,
    lng: 135.8048,
    visitedDate: "2024-10-19",
    heroImage: "/heroes/nara.webp",
    journal: `Nara is deer and temples in parkland — Todai-ji's great Buddha, stone lanterns lining forest paths, tame deer bowing for crackers in the morning mist.

I painted the lantern corridor at Kasuga Taisha and deer in Nara Park with soft sepia and temple vermillion. Small city, immense calm.`,
  },
  {
    slug: "singapore",
    name: "Singapore",
    country: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
    visitedDate: "2024-11-08",
    heroImage: "/heroes/singapore.webp",
    journal: `Singapore is tropical modernity — Gardens by the Bay glowing at night, shophouses in pastel rows, hawker centres full of steam and spice.

I painted Marina Bay at blue hour and the colourful houses of Joo Chiat, using saturated greens and teals that feel uniquely Southeast Asian. Clean, humid, luminous.`,
  },
  {
    slug: "ho-chi-minh",
    name: "Ho Chi Minh City",
    country: "Vietnam",
    lat: 10.8231,
    lng: 106.6297,
    visitedDate: "2024-11-12",
    heroImage: "/heroes/ho-chi-minh.webp",
    journal: `Ho Chi Minh City moves at motorbike speed — a river of scooters, coffee dripping through phin filters, French colonial balconies draped in bougainvillea.

I painted Ben Thanh Market at dawn and the Saigon River at sunset, working fast in hot-weather washes. Chaos and beauty intertwined on every corner.`,
  },
  {
    slug: "hanoi",
    name: "Hanoi",
    country: "Vietnam",
    lat: 21.0285,
    lng: 105.8542,
    visitedDate: "2024-11-15",
    heroImage: "/heroes/hanoi.webp",
    journal: `Hanoi is old quarter labyrinth and lake-side calm — Hoàn Kiếm at misty morning, pho steam rising on every block, the Train Street defying logic and physics.

I painted the Old Quarter from a balcony and the lake at golden hour, using French ultramarine and warm ochre. A city that rewards patience and early mornings.`,
  },
  {
    slug: "shanghai",
    name: "Shanghai",
    country: "China",
    lat: 31.2304,
    lng: 121.4737,
    visitedDate: "2025-01-10",
    heroImage: "/heroes/shanghai.webp",
    journal: `Shanghai is the future dressed in Art Deco — the Bund's colonial facades facing Pudong's sci-fi skyline across the Huangpu River.

I painted the skyline at night in indigo and gold, and the French Concession's plane trees in afternoon light. Scale here is overwhelming; watercolour helps make it intimate.`,
  },
  {
    slug: "hangzhou",
    name: "Hangzhou",
    country: "China",
    lat: 30.2741,
    lng: 120.1551,
    visitedDate: "2025-01-12",
    heroImage: "/heroes/hangzhou.webp",
    journal: `Hangzhou is West Lake poetry made landscape — willows trailing in water, pagodas on hillsides, mist that turns the lake into a Song dynasty painting.

I painted West Lake at dawn and the causeways in soft horizontal washes. Marco Polo called it the finest city on earth; I call it the finest subject for a postcard.`,
  },
  {
    slug: "fuzhou",
    name: "Fuzhou",
    country: "China",
    lat: 26.0745,
    lng: 119.2965,
    visitedDate: "2025-01-14",
    heroImage: "/heroes/fuzhou.webp",
    journal: `Fuzhou is tea and river light — the Min River winding through the city, Sanfang Qixiang's ancient lanes, jasmine tea scent on every corner.

Less visited than Beijing or Shanghai, Fuzhou offered quiet sketching and unexpected warmth. I painted the old lanes and river bridges in humid greens and stone grey.`,
  },
  {
    slug: "beijing",
    name: "Beijing",
    country: "China",
    lat: 39.9042,
    lng: 116.4074,
    visitedDate: "2025-01-08",
    heroImage: "/heroes/beijing.webp",
    journal: `Beijing is imperial scale — the Forbidden City's vermillion walls, hutongs disappearing between towers, the Great Wall on the horizon like a brushstroke on a ridge.

I painted hutong life at dawn and Jingshan Park views over the Forbidden City. Winter light here is crisp and dry; colours stay sharp on the paper.`,
  },
  {
    slug: "nanjing",
    name: "Nanjing",
    country: "China",
    lat: 32.0603,
    lng: 118.7969,
    visitedDate: "2025-01-16",
    heroImage: "/heroes/nanjing.webp",
    journal: `Nanjing is history layered on the Yangtze — Ming dynasty walls, plum blossoms in winter, the river wide and brown carrying centuries southward.

I painted the city wall at sunset and Xuanwu Lake in morning mist. A former capital that feels reflective rather than monumental — suited to quiet watercolour study.`,
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    country: "United States",
    lat: 34.0522,
    lng: -118.2437,
    visitedDate: "2024-09-05",
    heroImage: "/heroes/los-angeles.webp",
    journal: `Los Angeles is light without apology — golden hour that lasts an hour, palm silhouettes against hazy blue, the Pacific always somewhere nearby.

I painted Griffith Observatory views and Venice Beach at sunset, working in warm cadmium yellow and cerulean. A city that looks best when the sun is low and the air turns soft.`,
  },
  {
    slug: "las-vegas",
    name: "Las Vegas",
    country: "United States",
    lat: 36.1699,
    lng: -115.1398,
    visitedDate: "2024-09-08",
    heroImage: "/heroes/las-vegas.webp",
    journal: `Las Vegas is neon made architecture — the Strip at night is a watercolor challenge of impossible colour, fountains and desert sky, the surreal stacked beside the ordinary.

I painted the Strip from a hotel window at blue hour and Red Rock Canyon in morning clarity — ochre stone against impossible city glow. Surrealism in pigment.`,
  },
  {
    slug: "new-york",
    name: "New York",
    country: "United States",
    lat: 40.7128,
    lng: -74.006,
    visitedDate: "2024-09-12",
    heroImage: "/heroes/new-york.webp",
    journal: `New York is vertical energy — yellow cabs, steam rising from subway grates, the skyline from Brooklyn Bridge at dusk. Every block is a composition waiting to happen.

I painted Central Park in autumn ochre and the Manhattan skyline from DUMBO, using Payne's grey for the river and warm lamp light for the windows. The city that never stops moving — but pauses beautifully at golden hour.`,
  },
  {
    slug: "tenerife",
    name: "Tenerife",
    country: "Spain",
    lat: 28.2916,
    lng: -16.6291,
    visitedDate: "2024-02-20",
    heroImage: "/heroes/tenerife.webp",
    journal: `Tenerife is Atlantic light on volcanic stone — Teide rising above the clouds, banana plantations on terraced hillsides, black sand beaches that feel otherworldly.

I painted Mount Teide from La Orotava and coastal villages in saturated blues and volcanic grey. The Canary Islands hold a palette unlike anywhere else in Europe — bold, sun-bleached, alive.`,
  },
  {
    slug: "grand-canyon",
    name: "Grand Canyon",
    country: "United States",
    lat: 36.0544,
    lng: -112.1401,
    visitedDate: "2024-09-10",
    heroImage: "/heroes/grand-canyon.webp",
    journal: `The Grand Canyon is scale that humbles pigment — layers of red and ochre descending into shadow, the Colorado River a silver thread a mile below, light shifting the walls hour by hour.

No photograph prepares you. I painted from the South Rim at sunrise and sunset, layering transparent washes of burnt sienna, quinacridone rose, and deep ultramarine for the depths. Some places demand watercolour because only layers can suggest the depth.`,
  },
  {
    slug: "antelope-canyon",
    name: "Antelope Canyon",
    country: "United States",
    lat: 36.8619,
    lng: -111.3743,
    visitedDate: "2024-09-11",
    heroImage: "/heroes/antelope-canyon.webp",
    journal: `Antelope Canyon is light carved into stone — narrow slot corridors, beams of sun falling like solid gold through dust, walls flowing in curves that seem impossible.

Upper Antelope at midday is a pilgrimage of photographers for good reason. I painted the light beams in quinacridone gold and purple shadow, letting wet pigment run to echo the sandstone's own fluid lines. Nature's cathedral.`,
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    lat: 25.2048,
    lng: 55.2708,
    visitedDate: "2024-12-05",
    heroImage: "/heroes/dubai.webp",
    journal: `Dubai is ambition rendered in glass and light — Burj Khalifa piercing haze, the Marina reflecting towers at dusk, old creek wind towers beside futuristic metro lines.

I painted the skyline from Dubai Frame at golden hour and the Al Fahidi quarter in warm ochre and teal shadows. A city that feels like the future sketched in pencil — then painted in bold.`,
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    country: "United Arab Emirates",
    lat: 24.4539,
    lng: 54.3773,
    visitedDate: "2024-12-08",
    heroImage: "/heroes/abu-dhabi.webp",
    journal: `Abu Dhabi moves at a different pace than Dubai — wide corniches, the Sheikh Zayed Mosque in blinding white and gold, desert meeting sea along the Corniche.

I painted the mosque at dusk when the domes turn lavender and the minarets glow. Quiet grandeur — watercolour suits this city; it softens the scale into something human.`,
  },
];
