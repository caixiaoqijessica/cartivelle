import type { TripDay } from "@/lib/types";

function days(
  citySlug: string,
  startDate: string,
  entries: { title: string; activities: string[] }[]
): TripDay[] {
  const base = new Date(startDate);
  return entries.map((entry, index) => {
    const date = new Date(base);
    date.setDate(base.getDate() + index);
    return {
      citySlug,
      day: index + 1,
      date: date.toISOString().slice(0, 10),
      title: entry.title,
      activities: entry.activities,
    };
  });
}

export const trips: TripDay[] = [
  ...days("glasgow", "2024-06-12", [
    {
      title: "Kelvingrove & West End",
      activities: [
        "Morning walk through Kelvingrove Park",
        "Sketched the museum facade from the lawns",
        "Coffee on Byres Road",
        "Started a watercolor of the park trees",
      ],
    },
    {
      title: "River Clyde & City Centre",
      activities: [
        "Explored the Riverside Museum area",
        "Photographed the Clyde at golden hour",
        "Finished Kelvingrove postcard",
      ],
    },
  ]),
  ...days("edinburgh", "2024-06-15", [
    {
      title: "Old Town & Royal Mile",
      activities: [
        "Walked the Royal Mile at opening hour",
        "Sketched St Giles' Cathedral",
        "Afternoon tea near the Castle",
      ],
    },
    {
      title: "Arthur's Seat & New Town",
      activities: [
        "Sunrise hike up Arthur's Seat",
        "Painted the city panorama",
        "Evening stroll through Georgian streets",
      ],
    },
  ]),
  ...days("aberdeen", "2024-07-02", [
    {
      title: "Harbour & Footdee",
      activities: [
        "Explored Footdee fishing village",
        "Photographed harbour boats",
        "Sketched granite architecture on Union Street",
      ],
    },
    {
      title: "Coast & Departure",
      activities: [
        "Morning on Aberdeen beach",
        "Final postcard of the harbour",
      ],
    },
  ]),
  ...days("oban", "2024-07-05", [
    {
      title: "Waterfront & McCaig's Tower",
      activities: [
        "Climbed to McCaig's Tower for bay views",
        "Painted Oban Bay from the promenade",
        "Seafood lunch on the pier",
      ],
    },
    {
      title: "Isle Day Trip",
      activities: [
        "Ferry views and island sketches",
        "Collected reference photos for postcards",
      ],
    },
  ]),
  ...days("leeds", "2024-05-20", [
    {
      title: "Arcades & Markets",
      activities: [
        "Victorian arcades photography walk",
        "Sketched County Arcade ironwork",
        "Kirkgate Market browsing",
      ],
    },
    {
      title: "Canals",
      activities: [
        "Leeds-Liverpool canal towpath walk",
        "Painted a canal-side scene",
      ],
    },
  ]),
  ...days("manchester", "2024-05-22", [
    {
      title: "Castlefield & Canals",
      activities: [
        "Castlefield basin at blue hour",
        "Photographed Roman fort ruins",
        "Started canal warehouse watercolor",
      ],
    },
    {
      title: "Northern Quarter",
      activities: [
        "Street art and café sketching",
        "John Rylands Library visit",
        "Finished Manchester postcard",
      ],
    },
  ]),
  ...days("haworth", "2024-05-18", [
    {
      title: "Main Street & Parsonage",
      activities: [
        "Early morning on cobbled Main Street",
        "Brontë Parsonage Museum visit",
        "Painted the steep village hill",
      ],
    },
    {
      title: "Moors",
      activities: [
        "Walk on the Yorkshire moors",
        "Photographed heather and dry stone walls",
      ],
    },
  ]),
  ...days("york", "2024-05-25", [
    {
      title: "Minster & Shambles",
      activities: [
        "York Minster exterior sketches",
        "The Shambles at dusk",
        "Walked the city walls",
      ],
    },
    {
      title: "River Ouse",
      activities: [
        "Riverside walk and boat photos",
        "Completed York Minster watercolor",
      ],
    },
  ]),
  ...days("knaresborough", "2024-05-26", [
    {
      title: "Castle & Viaduct",
      activities: [
        "Knaresborough Castle views over the Nidd",
        "Painted the railway viaduct",
        "Rowing boats on the river",
      ],
    },
    {
      title: "Market & Gorge",
      activities: [
        "Market square sketches",
        "Riverside path photography",
      ],
    },
  ]),
  ...days("dublin", "2024-08-10", [
    {
      title: "Georgian Dublin",
      activities: [
        "St Stephen's Green morning walk",
        "Photographed colourful doorways",
        "Trinity College campus",
      ],
    },
    {
      title: "Temple Bar & Liffey",
      activities: [
        "Temple Bar sketches (quiet morning)",
        "Ha'penny Bridge at sunset",
        "Finished Dublin postcard series",
      ],
    },
  ]),
  ...days("galway", "2024-08-14", [
    {
      title: "Latin Quarter",
      activities: [
        "Shop Street buskers and colour",
        "Spanish Arch and harbour",
        "Painted Claddagh waterfront",
      ],
    },
    {
      title: "Salthill",
      activities: [
        "Salthill Promenade walk",
        "Atlantic coast photography",
        "Final Galway watercolors",
      ],
    },
  ]),
  ...days("paris", "2023-09-08", [
    {
      title: "Montmartre & Seine",
      activities: [
        "Montmartre at dawn",
        "Seine quai watercolor session",
        "Musée d'Orsay visit",
      ],
    },
    {
      title: "Le Marais",
      activities: [
        "Place des Vosges morning light",
        "Marais courtyard sketches",
        "Painted Parisian rooftops",
      ],
    },
  ]),
  ...days("colmar", "2023-09-12", [
    {
      title: "Petite Venise",
      activities: [
        "Canal-side houses at sunrise",
        "Painted Little Venice reflection",
        "Old town wandering",
      ],
    },
    {
      title: "Museums & Markets",
      activities: [
        "Unterlinden Museum",
        "Marché Couvert sketches",
      ],
    },
  ]),
  ...days("copenhagen", "2024-04-05", [
    {
      title: "Nyhavn & Harbour",
      activities: [
        "Nyhavn facades at golden hour",
        "Harbour walk and photography",
        "Painted coloured townhouses",
      ],
    },
    {
      title: "Christianshavn",
      activities: [
        "Canal-side bike ride",
        "Round Tower views",
        "Café sketching session",
      ],
    },
  ]),
  ...days("malmo", "2024-04-08", [
    {
      title: "Waterfront",
      activities: [
        "Turning Torso and Øresund views",
        "Lilla Torg cobblestone sketches",
        "Old town photography",
      ],
    },
    {
      title: "Bridge Day",
      activities: [
        "Walked to the Øresund Bridge viewpoint",
        "Completed Malmö postcard",
      ],
    },
  ]),
  ...days("prague", "2024-02-14", [
    {
      title: "Charles Bridge & Castle",
      activities: [
        "Charles Bridge at misty dawn",
        "Prague Castle exterior walk",
        "Painted bridge statues in snow-light",
      ],
    },
    {
      title: "Old Town",
      activities: [
        "Old Town Square and Astronomical Clock",
        "Jewish Quarter wandering",
        "Evening tram sketches",
      ],
    },
  ]),
  ...days("vienna", "2024-02-18", [
    {
      title: "Ringstrasse & Cathedral",
      activities: [
        "St Stephen's Cathedral sketches",
        "Ringstrasse architecture walk",
        "Coffee house watercolor break",
      ],
    },
    {
      title: "Belvedere & Markets",
      activities: [
        "Belvedere gardens",
        "Naschmarkt colours and spices",
        "Finished Vienna postcard",
      ],
    },
  ]),
  ...days("krakow", "2024-01-20", [
    {
      title: "Main Square",
      activities: [
        "Rynek Główny in winter light",
        "Cloth Hall photography",
        "Painted the square at night",
      ],
    },
    {
      title: "Kazimierz & Wawel",
      activities: [
        "Kazimierz district wandering",
        "Wawel Castle from the Vistula",
        "Final Kraków sketches",
      ],
    },
  ]),
  ...days("wroclaw", "2024-01-22", [
    {
      title: "Market Square & Dwarfs",
      activities: [
        "Market Square architecture",
        "Dwarf statue hunt through old town",
        "Painted Gothic town hall",
      ],
    },
    {
      title: "Cathedral Island",
      activities: [
        "Ostrów Tumski morning walk",
        "River Oder reflections",
        "Completed Wrocław series",
      ],
    },
  ]),
  ...days("kyoto", "2024-10-18", [
    {
      title: "Fushimi Inari & Gion",
      activities: [
        "Fushimi Inari torii gates at dawn",
        "Gion district afternoon walk",
        "Started vermillion gate watercolor",
      ],
    },
    {
      title: "Arashiyama & Philosopher's Path",
      activities: [
        "Bamboo grove photography",
        "Philosopher's Path autumn colours",
        "Completed Kyoto postcard series",
      ],
    },
  ]),
  ...days("nara", "2024-10-19", [
    {
      title: "Todai-ji & Nara Park",
      activities: [
        "Todai-ji Great Buddha",
        "Deer in Nara Park morning light",
        "Sketched temple grounds",
      ],
    },
    {
      title: "Kasuga Taisha",
      activities: [
        "Stone lantern corridor walk",
        "Painted Kasuga Taisha postcard",
      ],
    },
  ]),
  ...days("nagoya", "2024-10-20", [
    {
      title: "Castle & Sakae",
      activities: [
        "Nagoya Castle exterior",
        "Sakae district exploration",
        "Canal district at sunset",
      ],
    },
    {
      title: "Shrines & Departure",
      activities: [
        "Atsuta Shrine visit",
        "Final Nagoya sketches",
      ],
    },
  ]),
  ...days("tokyo", "2024-10-22", [
    {
      title: "Senso-ji & Asakusa",
      activities: [
        "Senso-ji Temple at sunrise",
        "Nakamise shopping street",
        "Started temple gate watercolor",
      ],
    },
    {
      title: "Shibuya & Shinjuku",
      activities: [
        "Shibuya Crossing photo series",
        "Shinjuku night photography",
        "Completed Tokyo postcards",
      ],
    },
  ]),
  ...days("singapore", "2024-11-08", [
    {
      title: "Marina Bay & Gardens",
      activities: [
        "Gardens by the Bay morning walk",
        "Marina Bay Sands skyline at dusk",
        "Painted Supertree Grove",
      ],
    },
    {
      title: "Heritage Districts",
      activities: [
        "Chinatown shophouses",
        "Joo Chiat colourful houses",
        "Hawker centre sketches",
      ],
    },
  ]),
  ...days("ho-chi-minh", "2024-11-12", [
    {
      title: "District 1 & Markets",
      activities: [
        "Ben Thanh Market at dawn",
        "Notre-Dame Cathedral exterior",
        "Coffee shop sketching",
      ],
    },
    {
      title: "Saigon River",
      activities: [
        "Riverfront walk at sunset",
        "Motorbike street photography",
        "Finished HCMC watercolors",
      ],
    },
  ]),
  ...days("hanoi", "2024-11-15", [
    {
      title: "Old Quarter",
      activities: [
        "Old Quarter morning exploration",
        "Pho breakfast and people-watching",
        "Painted narrow street scene",
      ],
    },
    {
      title: "Hoàn Kiếm & Temple",
      activities: [
        "Hoàn Kiếm Lake at golden hour",
        "Temple of Literature visit",
        "Train Street photography",
      ],
    },
  ]),
  ...days("beijing", "2025-01-08", [
    {
      title: "Forbidden City",
      activities: [
        "Forbidden City exterior walk",
        "Jingshan Park panoramic view",
        "Painted imperial roofline",
      ],
    },
    {
      title: "Hutongs",
      activities: [
        "Hutong alley morning wander",
        "Local breakfast and sketching",
        "Completed Beijing series",
      ],
    },
  ]),
  ...days("shanghai", "2025-01-10", [
    {
      title: "The Bund & Pudong",
      activities: [
        "Bund waterfront at sunrise",
        "Pudong skyline night photography",
        "Painted skyline watercolor",
      ],
    },
    {
      title: "French Concession",
      activities: [
        "Plane tree avenues walk",
        "Yu Garden visit",
        "Café sketching session",
      ],
    },
  ]),
  ...days("hangzhou", "2025-01-12", [
    {
      title: "West Lake",
      activities: [
        "West Lake dawn boat views",
        "Su Causeway walk",
        "Painted lake and pagoda scene",
      ],
    },
    {
      title: "Temples & Hills",
      activities: [
        "Lingyin Temple visit",
        "Leifeng Pagoda sunset",
        "Final Hangzhou postcards",
      ],
    },
  ]),
  ...days("fuzhou", "2025-01-14", [
    {
      title: "Old Lanes",
      activities: [
        "Sanfang Qixiang historic lanes",
        "Min River waterfront walk",
        "Painted old lane watercolor",
      ],
    },
    {
      title: "Gu Mountain",
      activities: [
        "Gu Mountain hike and views",
        "Hot Spring Park afternoon",
      ],
    },
  ]),
  ...days("nanjing", "2025-01-16", [
    {
      title: "City Wall & Lake",
      activities: [
        "Ming City Wall walk",
        "Xuanwu Lake morning mist",
        "Plum blossom photography",
      ],
    },
    {
      title: "Confucius Temple",
      activities: [
        "Confucius Temple area",
        "Yangtze riverfront views",
        "Completed Nanjing series",
      ],
    },
  ]),
  ...days("los-angeles", "2024-09-05", [
    {
      title: "Griffith & Hollywood",
      activities: [
        "Griffith Observatory sunrise views",
        "Hollywood Hills photography walk",
        "Started LA skyline watercolor",
      ],
    },
    {
      title: "Coast & Santa Monica",
      activities: [
        "Venice Beach boardwalk sketches",
        "Santa Monica Pier at sunset",
        "Completed Los Angeles postcards",
      ],
    },
  ]),
  ...days("las-vegas", "2024-09-08", [
    {
      title: "The Strip at Night",
      activities: [
        "Strip photography at blue hour",
        "Bellagio Fountains show",
        "Painted neon Strip watercolor",
      ],
    },
    {
      title: "Desert & Downtown",
      activities: [
        "Red Rock Canyon morning hike",
        "Fremont Street Experience",
        "Final Las Vegas sketches",
      ],
    },
  ]),
  ...days("new-york", "2024-09-12", [
    {
      title: "Manhattan Icons",
      activities: [
        "Central Park autumn walk",
        "Times Square morning light",
        "Sketched skyline from Rockefeller Center",
      ],
    },
    {
      title: "Brooklyn & Bridges",
      activities: [
        "Brooklyn Bridge walk at dusk",
        "DUMBO waterfront photography",
        "Completed New York postcard series",
      ],
    },
  ]),
  ...days("tenerife", "2024-02-20", [
    {
      title: "Teide & La Orotava",
      activities: [
        "Mount Teide viewpoints above the clouds",
        "La Orotava historic town walk",
        "Painted Teide volcanic landscape",
      ],
    },
    {
      title: "Coast & Valleys",
      activities: [
        "Black sand beach photography",
        "Masca Valley drive and sketches",
        "Completed Tenerife postcards",
      ],
    },
  ]),
  ...days("perth", "2024-07-10", [
    {
      title: "River Tay & City Centre",
      activities: [
        "Riverside walk along the Tay",
        "High Street and city centre sketches",
        "Kinnoull Hill panoramic views",
      ],
    },
    {
      title: "Scone & Surrounds",
      activities: [
        "Scone Palace visit",
        "Waterfront café sketching",
        "Final Perth, Scotland watercolors",
      ],
    },
  ]),
  ...days("grand-canyon", "2024-09-10", [
    {
      title: "South Rim Sunrise",
      activities: [
        "Mather Point at dawn",
        "Rim trail photography walk",
        "Started canyon layer watercolor",
      ],
    },
    {
      title: "Desert View & Sunset",
      activities: [
        "Desert View Watchtower",
        "Golden hour rim painting session",
        "Completed Grand Canyon postcard",
      ],
    },
  ]),
  ...days("antelope-canyon", "2024-09-11", [
    {
      title: "Upper Antelope",
      activities: [
        "Upper Antelope guided tour",
        "Midday light beam photography",
        "Painted slot canyon light study",
      ],
    },
    {
      title: "Lower Antelope & Page",
      activities: [
        "Lower Antelope descent walk",
        "Page town and Lake Powell views",
        "Final Antelope Canyon series",
      ],
    },
  ]),
  ...days("dubai", "2024-12-05", [
    {
      title: "Marina & Downtown",
      activities: [
        "Dubai Marina waterfront walk",
        "Burj Khalifa observation deck at sunset",
        "Started skyline watercolor",
      ],
    },
    {
      title: "Old Dubai",
      activities: [
        "Al Fahidi historic district",
        "Dubai Creek abra ride and sketches",
        "Completed Dubai postcard series",
      ],
    },
  ]),
  ...days("abu-dhabi", "2024-12-08", [
    {
      title: "Sheikh Zayed Mosque",
      activities: [
        "Mosque morning visit and photography",
        "Painted domes at dusk",
        "Courtyard reflection studies",
      ],
    },
    {
      title: "Corniche & Saadiyat",
      activities: [
        "Corniche waterfront walk",
        "Louvre Abu Dhabi exterior",
        "Final Abu Dhabi watercolors",
      ],
    },
  ]),
];
