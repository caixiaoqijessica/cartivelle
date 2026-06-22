import type { MapSpot } from "@/lib/types";

type RawMapSpot = Omit<MapSpot, "order"> & { order?: number };

/** Real-world coordinates for city page map pins. */
export const cityMapSpots: Record<string, RawMapSpot[]> = {
  glasgow: [
    { id: "kelvingrove", name: "Kelvingrove Park", lat: 55.8686, lng: -4.2906 },
    { id: "west-end", name: "West End", lat: 55.874, lng: -4.298 },
    { id: "river-clyde", name: "River Clyde", lat: 55.857, lng: -4.254 },
    { id: "george-square", name: "George Square", lat: 55.8611, lng: -4.25 },
  ],
  edinburgh: [
    { id: "castle", name: "Edinburgh Castle", lat: 55.9486, lng: -3.1999 },
    { id: "royal-mile", name: "Royal Mile", lat: 55.9502, lng: -3.1883 },
    { id: "arthurs-seat", name: "Arthur's Seat", lat: 55.9445, lng: -3.1619 },
    { id: "dean-village", name: "Dean Village", lat: 55.9526, lng: -3.2183 },
  ],
  aberdeen: [
    { id: "footdee", name: "Footdee", lat: 57.1378, lng: -2.0775 },
    { id: "union-street", name: "Union Street", lat: 57.1475, lng: -2.0975 },
    { id: "old-town", name: "Old Aberdeen", lat: 57.168, lng: -2.102 },
    { id: "beach", name: "Aberdeen Beach", lat: 57.151, lng: -2.074 },
  ],
  oban: [
    { id: "bay", name: "Oban Bay", lat: 56.414, lng: -5.472 },
    { id: "mccaig", name: "McCaig's Tower", lat: 56.416, lng: -5.476 },
    { id: "pier", name: "North Pier", lat: 56.418, lng: -5.474 },
    { id: "seafront", name: "Seafront", lat: 56.415, lng: -5.47 },
  ],
  leeds: [
    { id: "arcades", name: "Victorian Arcades", lat: 53.7975, lng: -1.543 },
    { id: "canal", name: "Leeds Canal", lat: 53.792, lng: -1.548 },
    { id: "kirkgate", name: "Kirkgate Market", lat: 53.796, lng: -1.537 },
    { id: "city-square", name: "City Square", lat: 53.7969, lng: -1.5491 },
  ],
  manchester: [
    { id: "castlefield", name: "Castlefield", lat: 53.474, lng: -2.254 },
    { id: "northern-quarter", name: "Northern Quarter", lat: 53.483, lng: -2.234 },
    { id: "john-rylands", name: "John Rylands Library", lat: 53.4803, lng: -2.2487 },
    { id: "salford-quays", name: "Salford Quays", lat: 53.4706, lng: -2.294 },
  ],
  haworth: [
    { id: "main-street", name: "Main Street", lat: 53.831, lng: -1.957 },
    { id: "parsonage", name: "Brontë Parsonage", lat: 53.8315, lng: -1.9573 },
    { id: "moor", name: "Yorkshire Moors", lat: 53.84, lng: -1.97 },
    { id: "station", name: "Haworth Station", lat: 53.828, lng: -1.954 },
  ],
  york: [
    { id: "minster", name: "York Minster", lat: 53.9623, lng: -1.0819 },
    { id: "shambles", name: "The Shambles", lat: 53.9596, lng: -1.0803 },
    { id: "walls", name: "City Walls", lat: 53.959, lng: -1.078 },
    { id: "ouse", name: "River Ouse", lat: 53.956, lng: -1.085 },
  ],
  knaresborough: [
    { id: "castle", name: "Knaresborough Castle", lat: 54.007, lng: -1.465 },
    { id: "nidd", name: "River Nidd", lat: 54.008, lng: -1.468 },
    { id: "viaduct", name: "Railway Viaduct", lat: 54.009, lng: -1.463 },
    { id: "market", name: "Market Square", lat: 54.0085, lng: -1.466 },
  ],
  dublin: [
    { id: "trinity", name: "Trinity College", lat: 53.3438, lng: -6.2546 },
    { id: "temple-bar", name: "Temple Bar", lat: 53.3455, lng: -6.2629 },
    { id: "liffey", name: "River Liffey", lat: 53.347, lng: -6.26 },
    { id: "phoenix-park", name: "Phoenix Park", lat: 53.3559, lng: -6.3298 },
  ],
  galway: [
    { id: "latin-quarter", name: "Latin Quarter", lat: 53.271, lng: -9.053 },
    { id: "claddagh", name: "The Claddagh", lat: 53.268, lng: -9.055 },
    { id: "salthill", name: "Salthill Promenade", lat: 53.258, lng: -9.086 },
    { id: "spanish-arch", name: "Spanish Arch", lat: 53.27, lng: -9.054 },
  ],
  paris: [
    { id: "montmartre", name: "Montmartre", lat: 48.8867, lng: 2.3431 },
    { id: "seine", name: "Seine River", lat: 48.8566, lng: 2.3522 },
    { id: "marais", name: "Le Marais", lat: 48.8566, lng: 2.3622 },
    { id: "orsay", name: "Musée d'Orsay", lat: 48.86, lng: 2.3266 },
  ],
  colmar: [
    { id: "little-venice", name: "Petite Venise", lat: 48.074, lng: 7.358 },
    { id: "old-town", name: "Old Town", lat: 48.079, lng: 7.358 },
    { id: "unterlinden", name: "Unterlinden Museum", lat: 48.0779, lng: 7.3553 },
    { id: "market", name: "Marché Couvert", lat: 48.076, lng: 7.356 },
  ],
  copenhagen: [
    { id: "nyhavn", name: "Nyhavn", lat: 55.6799, lng: 12.5908 },
    { id: "roskilde", name: "Harbour", lat: 55.681, lng: 12.593 },
    { id: "round-tower", name: "Round Tower", lat: 55.6814, lng: 12.5757 },
    { id: "christianshavn", name: "Christianshavn", lat: 55.673, lng: 12.593 },
  ],
  malmo: [
    { id: "turning-torso", name: "Turning Torso", lat: 55.6133, lng: 12.9764 },
    { id: "lilla-torg", name: "Lilla Torg", lat: 55.605, lng: 12.999 },
    { id: "oresund", name: "Øresund", lat: 55.61, lng: 12.98 },
    { id: "old-town", name: "Gamla Staden", lat: 55.606, lng: 13.0 },
  ],
  prague: [
    { id: "charles-bridge", name: "Charles Bridge", lat: 50.0865, lng: 14.4114 },
    { id: "castle", name: "Prague Castle", lat: 50.091, lng: 14.4016 },
    { id: "old-town", name: "Old Town Square", lat: 50.0875, lng: 14.4213 },
    { id: "vitava", name: "Vltava River", lat: 50.0755, lng: 14.4148 },
  ],
  vienna: [
    { id: "stephens", name: "St Stephen's Cathedral", lat: 48.2085, lng: 16.3731 },
    { id: "ring", name: "Ringstrasse", lat: 48.204, lng: 16.366 },
    { id: "belvedere", name: "Belvedere", lat: 48.1916, lng: 16.3807 },
    { id: "naschmarkt", name: "Naschmarkt", lat: 48.1988, lng: 16.363 },
  ],
  krakow: [
    { id: "main-square", name: "Main Square", lat: 50.0616, lng: 19.9373 },
    { id: "wawel", name: "Wawel Castle", lat: 50.054, lng: 19.935 },
    { id: "kazimierz", name: "Kazimierz", lat: 50.051, lng: 19.944 },
    { id: "planty", name: "Planty Park", lat: 50.061, lng: 19.94 },
  ],
  wroclaw: [
    { order: 1, id: "old-town", name: "Wrocław Old Town", lat: 51.1105, lng: 17.0319 },
    {
      order: 2,
      id: "bourgeois-art-museum",
      name: "Museum Sztuki Mieszczańskiej",
      lat: 51.1086,
      lng: 17.0385,
    },
    { order: 3, id: "cathedral", name: "Wrocław Cathedral", lat: 51.1142, lng: 17.0464 },
    {
      order: 4,
      id: "national-museum",
      name: "National Museum in Wrocław",
      lat: 51.1108,
      lng: 17.075,
    },
  ],
  kyoto: [
    { id: "fushimi", name: "Fushimi Inari", lat: 34.9671, lng: 135.7727 },
    { id: "arashiyama", name: "Arashiyama", lat: 35.0094, lng: 135.677 },
    { id: "gion", name: "Gion District", lat: 35.0037, lng: 135.7788 },
    { id: "philosopher", name: "Philosopher's Path", lat: 35.026, lng: 135.794 },
  ],
  tokyo: [
    { id: "shinjuku", name: "Shinjuku", lat: 35.6938, lng: 139.7034 },
    { id: "sensoji", name: "Senso-ji Temple", lat: 35.7148, lng: 139.7967 },
    { id: "shibuya", name: "Shibuya", lat: 35.6595, lng: 139.7005 },
    { id: "ueno", name: "Ueno Park", lat: 35.7142, lng: 139.773 },
  ],
  nagoya: [
    { id: "castle", name: "Nagoya Castle", lat: 35.1854, lng: 136.8996 },
    { id: "sakae", name: "Sakae District", lat: 35.168, lng: 136.907 },
    { id: "atsuta", name: "Atsuta Shrine", lat: 35.128, lng: 136.911 },
    { id: "canal", name: "Canal District", lat: 35.161, lng: 136.882 },
  ],
  nara: [
    { id: "todaiji", name: "Todai-ji", lat: 34.6889, lng: 135.8399 },
    { id: "nara-park", name: "Nara Park", lat: 34.6851, lng: 135.843 },
    { id: "kasuga", name: "Kasuga Taisha", lat: 34.681, lng: 135.848 },
    { id: "kofukuji", name: "Kōfuku-ji", lat: 34.6825, lng: 135.834 },
  ],
  singapore: [
    { id: "marina-bay", name: "Marina Bay", lat: 1.2834, lng: 103.8607 },
    { id: "gardens", name: "Gardens by the Bay", lat: 1.2816, lng: 103.8636 },
    { id: "chinatown", name: "Chinatown", lat: 1.2834, lng: 103.844 },
    { id: "joo-chiat", name: "Joo Chiat", lat: 1.314, lng: 103.901 },
  ],
  "ho-chi-minh": [
    { id: "ben-thanh", name: "Ben Thanh Market", lat: 10.7725, lng: 106.698 },
    { id: "notre-dame", name: "Notre-Dame Cathedral", lat: 10.7798, lng: 106.6992 },
    { id: "district-one", name: "District 1", lat: 10.7769, lng: 106.7009 },
    { id: "saigon-river", name: "Saigon River", lat: 10.77, lng: 106.705 },
  ],
  hanoi: [
    { id: "old-quarter", name: "Old Quarter", lat: 21.034, lng: 105.85 },
    { id: "hoan-kiem", name: "Hoàn Kiếm Lake", lat: 21.0285, lng: 105.8542 },
    { id: "train-street", name: "Train Street", lat: 21.017, lng: 105.842 },
    { id: "temple", name: "Temple of Literature", lat: 21.028, lng: 105.835 },
  ],
  shanghai: [
    { id: "bund", name: "The Bund", lat: 31.24, lng: 121.49 },
    { id: "pudong", name: "Pudong Skyline", lat: 31.2397, lng: 121.4998 },
    { id: "french-concession", name: "French Concession", lat: 31.214, lng: 121.445 },
    { id: "yu-garden", name: "Yu Garden", lat: 31.227, lng: 121.492 },
  ],
  hangzhou: [
    { id: "west-lake", name: "West Lake", lat: 30.243, lng: 120.15 },
    { id: "leifeng", name: "Leifeng Pagoda", lat: 30.231, lng: 120.149 },
    { id: "lingyin", name: "Lingyin Temple", lat: 30.242, lng: 120.096 },
    { id: "causeway", name: "Su Causeway", lat: 30.25, lng: 120.14 },
  ],
  fuzhou: [
    { id: "sanfang", name: "Sanfang Qixiang", lat: 26.082, lng: 119.296 },
    { id: "min-river", name: "Min River", lat: 26.074, lng: 119.306 },
    { id: "gu-mountain", name: "Gu Mountain", lat: 26.083, lng: 119.32 },
    { id: "hot-springs", name: "Hot Spring Park", lat: 26.1, lng: 119.31 },
  ],
  beijing: [
    { id: "forbidden-city", name: "Forbidden City", lat: 39.9163, lng: 116.3972 },
    { id: "tiananmen", name: "Tiananmen Square", lat: 39.9055, lng: 116.3976 },
    { id: "hutongs", name: "Hutong Alleys", lat: 39.936, lng: 116.4 },
    { id: "jingshan", name: "Jingshan Park", lat: 39.925, lng: 116.396 },
  ],
  nanjing: [
    { id: "city-wall", name: "Ming City Wall", lat: 32.07, lng: 118.8 },
    { id: "xuanwu", name: "Xuanwu Lake", lat: 32.073, lng: 118.797 },
    { id: "confucius", name: "Confucius Temple", lat: 32.022, lng: 118.794 },
    { id: "yangtze", name: "Yangtze River", lat: 32.06, lng: 118.75 },
  ],
  "los-angeles": [
    { id: "griffith", name: "Griffith Observatory", lat: 34.1184, lng: -118.3004 },
    { id: "venice", name: "Venice Beach", lat: 33.985, lng: -118.4695 },
    { id: "hollywood", name: "Hollywood Hills", lat: 34.1341, lng: -118.3215 },
    { id: "santa-monica", name: "Santa Monica Pier", lat: 34.0089, lng: -118.4973 },
  ],
  "las-vegas": [
    { id: "strip", name: "The Strip", lat: 36.1147, lng: -115.1728 },
    { id: "fremont", name: "Fremont Street", lat: 36.1699, lng: -115.1398 },
    { id: "bellagio", name: "Bellagio Fountains", lat: 36.1126, lng: -115.1767 },
    { id: "red-rock", name: "Red Rock Canyon", lat: 36.1357, lng: -115.4279 },
  ],
  "new-york": [
    { id: "central-park", name: "Central Park", lat: 40.7829, lng: -73.9654 },
    { id: "brooklyn-bridge", name: "Brooklyn Bridge", lat: 40.7061, lng: -73.9969 },
    { id: "times-square", name: "Times Square", lat: 40.758, lng: -73.9855 },
    { id: "dumbo", name: "DUMBO", lat: 40.7033, lng: -73.989 },
  ],
  tenerife: [
    { id: "teide", name: "Mount Teide", lat: 28.272, lng: -16.642 },
    { id: "la-orotava", name: "La Orotava", lat: 28.3906, lng: -16.5231 },
    { id: "santa-cruz", name: "Santa Cruz", lat: 28.4636, lng: -16.2518 },
    { id: "masca", name: "Masca Valley", lat: 28.309, lng: -16.839 },
  ],
  perth: [
    { id: "tay", name: "River Tay", lat: 56.395, lng: -3.43 },
    { id: "kinnoull", name: "Kinnoull Hill", lat: 56.408, lng: -3.4 },
    { id: "scone", name: "Scone Palace", lat: 56.424, lng: -3.404 },
    { id: "high-street", name: "High Street", lat: 56.397, lng: -3.437 },
  ],
  "grand-canyon": [
    { id: "south-rim", name: "South Rim", lat: 36.0544, lng: -112.1401 },
    { id: "mather-point", name: "Mather Point", lat: 36.0616, lng: -112.1079 },
    { id: "desert-view", name: "Desert View", lat: 36.0464, lng: -111.8231 },
    { id: "colorado", name: "Colorado River", lat: 36.1, lng: -112.1 },
  ],
  "antelope-canyon": [
    { id: "upper", name: "Upper Antelope", lat: 36.8619, lng: -111.3743 },
    { id: "lower", name: "Lower Antelope", lat: 36.9025, lng: -111.4123 },
    { id: "light-beam", name: "Light Beam Hall", lat: 36.8619, lng: -111.3743 },
    { id: "page", name: "Page, Arizona", lat: 36.9147, lng: -111.4558 },
  ],
  dubai: [
    { id: "burj-khalifa", name: "Burj Khalifa", lat: 25.1972, lng: 55.2744 },
    { id: "marina", name: "Dubai Marina", lat: 25.08, lng: 55.14 },
    { id: "al-fahidi", name: "Al Fahidi", lat: 25.2634, lng: 55.2972 },
    { id: "dubai-frame", name: "Dubai Frame", lat: 25.2355, lng: 55.3003 },
  ],
  "abu-dhabi": [
    { id: "mosque", name: "Sheikh Zayed Mosque", lat: 24.4128, lng: 54.475 },
    { id: "corniche", name: "Corniche", lat: 24.48, lng: 54.35 },
    { id: "louvre", name: "Louvre Abu Dhabi", lat: 24.5336, lng: 54.3983 },
    { id: "saadiyat", name: "Saadiyat Island", lat: 24.54, lng: 54.43 },
  ],
};

export function getMapSpotsForCity(slug: string): MapSpot[] {
  const spots = cityMapSpots[slug] ?? [];
  return spots
    .map((spot, index) => ({
      ...spot,
      order: spot.order ?? index + 1,
    }))
    .sort((a, b) => a.order - b.order);
}
