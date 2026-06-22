import fs from "fs";

const path = "data/city-map-spots.ts";
let s = fs.readFileSync(path, "utf8");

const wroclawBlock = `  wroclaw: [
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
  ],`;

s = s.replace(/  wroclaw: \[[\s\S]*?  \],/, wroclawBlock);

const spotLine =
  /(\{ )(id: "[^"]+", name: "[^"]+", lat: [^,]+, lng: [^}]+)(\})/g;
let spotInCity = 0;
let inArray = false;

s = s
  .split("\n")
  .map((line) => {
    if (/^  [a-z"-]+: \[$/.test(line)) {
      inArray = true;
      spotInCity = 0;
      return line;
    }
    if (inArray && line.trim() === "],") {
      inArray = false;
      return line;
    }
    if (inArray && line.includes('id: "') && !line.includes("order:")) {
      spotInCity++;
      return line.replace("{", `{ order: ${spotInCity}, `);
    }
    if (inArray && line.trim() === "{" && !line.includes("order")) {
      return line;
    }
    return line;
  })
  .join("\n");

// Fix multiline wroclaw entries already handled
fs.writeFileSync(path, s);
console.log("Updated", path);
