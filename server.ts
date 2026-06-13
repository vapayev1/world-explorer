/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

let cachedCountries: any[] = [];
let lastFetchTime = 0;
const CACHE_TTL = 300000; // 5 minutes cache

// Offline fallback dataset in case REST Countries API is unreachable or down
const BACKEND_FALLBACK_COUNTRIES: any[] = [
  {
    name: { common: "Uzbekistan", official: "Republic of Uzbekistan" },
    cca3: "UZB",
    flags: { png: "https://flagcdn.com/w320/uz.png", svg: "https://flagcdn.com/uz.svg", alt: "The flag of Uzbekistan" },
    population: 36000000,
    area: 447400,
    region: "Asia",
    subregion: "Central Asia",
    capital: ["Tashkent"],
    languages: { uzb: "Uzbek", rus: "Russian" },
    currencies: { UZS: { name: "Uzbekistani soʻm", symbol: "so'm" } },
    borders: ["KAZ", "KGZ", "TJK", "TKM", "AFG"],
    latlng: [41, 64],
    tld: [".uz"],
    timezones: ["UTC+05:00"],
    continents: ["Asia"]
  },
  {
    name: { common: "Germany", official: "Federal Republic of Germany" },
    cca3: "DEU",
    flags: { png: "https://flagcdn.com/w320/de.png", svg: "https://flagcdn.com/de.svg", alt: "The flag of Germany" },
    population: 83200000,
    area: 357114,
    region: "Europe",
    subregion: "Western Europe",
    capital: ["Berlin"],
    languages: { deu: "German" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    borders: ["AUT", "BEL", "CZE", "DNK", "FRA", "LUX", "NLD", "POL", "CHE"],
    latlng: [51, 9],
    tld: [".de"],
    timezones: ["UTC+01:00"],
    continents: ["Europe"]
  },
  {
    name: { common: "Japan", official: "Japan" },
    cca3: "JPN",
    flags: { png: "https://flagcdn.com/w320/jp.png", svg: "https://flagcdn.com/jp.svg", alt: "The flag of Japan" },
    population: 125700000,
    area: 377930,
    region: "Asia",
    subregion: "Eastern Asia",
    capital: ["Tokyo"],
    languages: { jpn: "Japanese" },
    currencies: { JPY: { name: "Japanese yen", symbol: "¥" } },
    borders: [],
    latlng: [36, 138],
    tld: [".jp"],
    timezones: ["UTC+09:00"],
    continents: ["Asia"]
  },
  {
    name: { common: "Brazil", official: "Federative Republic of Brazil" },
    cca3: "BRA",
    flags: { png: "https://flagcdn.com/w320/br.png", svg: "https://flagcdn.com/br.svg", alt: "The flag of Brazil" },
    population: 214300000,
    area: 8515767,
    region: "Americas",
    subregion: "South America",
    capital: ["Brasília"],
    languages: { por: "Portuguese" },
    currencies: { BRL: { name: "Brazilian real", symbol: "R$" } },
    borders: ["ARG", "BOL", "COL", "GUF", "GUY", "PRY", "PER", "SUR", "URY", "VEN"],
    latlng: [-10, -55],
    tld: [".br"],
    timezones: ["UTC-05:00", "UTC-04:00", "UTC-03:00", "UTC-02:00"],
    continents: ["South America"]
  },
  {
    name: { common: "Turkey", official: "Republic of Türkiye" },
    cca3: "TUR",
    flags: { png: "https://flagcdn.com/w320/tr.png", svg: "https://flagcdn.com/tr.svg", alt: "The flag of Turkey" },
    population: 85000000,
    area: 783562,
    region: "Asia",
    subregion: "Western Asia",
    capital: ["Ankara"],
    languages: { tur: "Turkish" },
    currencies: { TRY: { name: "Turkish lira", symbol: "₺" } },
    borders: ["ARM", "AZE", "BGR", "GEO", "GRC", "IRN", "IRQ", "SYR"],
    latlng: [39, 35],
    tld: [".tr"],
    timezones: ["UTC+03:00"],
    continents: ["Asia", "Europe"]
  },
  {
    name: { common: "United States", official: "United States of America" },
    cca3: "USA",
    flags: { png: "https://flagcdn.com/w320/us.png", svg: "https://flagcdn.com/us.svg", alt: "The flag of United States" },
    population: 331000000,
    area: 9372610,
    region: "Americas",
    subregion: "North America",
    capital: ["Washington, D.C."],
    languages: { eng: "English" },
    currencies: { USD: { name: "United States dollar", symbol: "$" } },
    borders: ["CAN", "MEX"],
    latlng: [38, -97],
    tld: [".us"],
    timezones: ["UTC-12:00", "UTC-11:00", "UTC-10:00", "UTC-09:00", "UTC-08:00", "UTC-07:00", "UTC-06:00", "UTC-05:00", "UTC-04:00"],
    continents: ["North America"]
  },
  {
    name: { common: "United Kingdom", official: "United Kingdom of Great Britain and Northern Ireland" },
    cca3: "GBR",
    flags: { png: "https://flagcdn.com/w320/gb.png", svg: "https://flagcdn.com/gb.svg", alt: "The flag of United Kingdom" },
    population: 67000000,
    area: 242495,
    region: "Europe",
    subregion: "Northern Europe",
    capital: ["London"],
    languages: { eng: "English" },
    currencies: { GBP: { name: "British pound", symbol: "£" } },
    borders: ["IRL"],
    latlng: [54, -2],
    tld: [".uk"],
    timezones: ["UTC+00:00"],
    continents: ["Europe"]
  },
  {
    name: { common: "Kazakhstan", official: "Republic of Kazakhstan" },
    cca3: "KAZ",
    flags: { png: "https://flagcdn.com/w320/kz.png", svg: "https://flagcdn.com/kz.svg", alt: "The flag of Kazakhstan" },
    population: 19000000,
    area: 2724900,
    region: "Asia",
    subregion: "Central Asia",
    capital: ["Astana"],
    languages: { kaz: "Kazakh", rus: "Russian" },
    currencies: { KZT: { name: "Kazakhstani tenge", symbol: "₸" } },
    borders: ["CHN", "KGZ", "RUS", "TJK", "TKM", "UZB"],
    latlng: [48, 68],
    tld: [".kz"],
    timezones: ["UTC+05:00", "UTC+06:00"],
    continents: ["Asia", "Europe"]
  },
  {
    name: { common: "France", official: "French Republic" },
    cca3: "FRA",
    flags: { png: "https://flagcdn.com/w320/fr.png", svg: "https://flagcdn.com/fr.svg", alt: "The flag of France" },
    population: 67390000,
    area: 543940,
    region: "Europe",
    subregion: "Western Europe",
    capital: ["Paris"],
    languages: { fra: "French" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    borders: ["AND", "BEL", "DEU", "ITA", "LUX", "MCG", "ESP", "CHE"],
    latlng: [46, 2],
    tld: [".fr"],
    timezones: ["UTC+01:00"],
    continents: ["Europe"]
  },
  {
    name: { common: "Egypt", official: "Arab Republic of Egypt" },
    cca3: "EGY",
    flags: { png: "https://flagcdn.com/w320/eg.png", svg: "https://flagcdn.com/eg.svg", alt: "The flag of Egypt" },
    population: 104000000,
    area: 1002450,
    region: "Africa",
    subregion: "Northern Africa",
    capital: ["Cairo"],
    languages: { ara: "Arabic" },
    currencies: { EGP: { name: "Egyptian pound", symbol: "E£" } },
    borders: ["ISR", "LBY", "SDN"],
    latlng: [27, 30],
    tld: [".eg"],
    timezones: ["UTC+02:00"],
    continents: ["Africa"]
  },
  {
    name: { common: "Australia", official: "Commonwealth of Australia" },
    cca3: "AUS",
    flags: { png: "https://flagcdn.com/w320/au.png", svg: "https://flagcdn.com/au.svg", alt: "The flag of Australia" },
    population: 25600000,
    area: 7692024,
    region: "Oceania",
    subregion: "Australia and New Zealand",
    capital: ["Canberra"],
    languages: { eng: "English" },
    currencies: { AUD: { name: "Australian dollar", symbol: "$" } },
    borders: [],
    latlng: [-27, 133],
    tld: [".au"],
    timezones: ["UTC+08:00", "UTC+09:30", "UTC+10:00"],
    continents: ["Oceania"]
  },
  {
    name: { common: "Canada", official: "Canada" },
    cca3: "CAN",
    flags: { png: "https://flagcdn.com/w320/ca.png", svg: "https://flagcdn.com/ca.svg", alt: "The flag of Canada" },
    population: 38000000,
    area: 9984670,
    region: "Americas",
    subregion: "North America",
    capital: ["Ottawa"],
    languages: { eng: "English", fra: "French" },
    currencies: { CAD: { name: "Canadian dollar", symbol: "$" } },
    borders: ["USA"],
    latlng: [60, -95],
    tld: [".ca"],
    timezones: ["UTC-08:00", "UTC-07:00", "UTC-06:00", "UTC-05:00", "UTC-04:00", "UTC-03:30"],
    continents: ["North America"]
  }
];

// Robust country normalization helper supporting multiple API structure variants
function normalizeCountries(data: any[]): any[] {
  return data.map((item: any) => {
    const cca3 = (item.cca3 || item.code || "").toUpperCase().trim();
    const cca2 = (item.cca2 || (cca3 ? cca3.substring(0, 2) : "")).toLowerCase().trim();

    let nameCommon = "";
    let nameOfficial = "";
    if (typeof item.name === "object" && item.name !== null) {
      nameCommon = item.name.common || item.name.official || "";
      nameOfficial = item.name.official || item.name.common || "";
    } else if (typeof item.name === "string") {
      nameCommon = item.name;
      nameOfficial = item.name;
    }

    if (!nameCommon) nameCommon = cca3 || "Belgisiz davlat";
    if (!nameOfficial) nameOfficial = nameCommon;

    let flagsPng = "";
    let flagsSvg = "";
    if (item.flags && typeof item.flags === "object") {
      flagsPng = item.flags.png || item.flags.svg || "";
      flagsSvg = item.flags.svg || item.flags.png || "";
    } else if (typeof item.flags === "string") {
      flagsPng = item.flags;
      flagsSvg = item.flags;
    }

    if (cca2 && cca2.length === 2 && (!flagsPng || !flagsSvg)) {
      if (!flagsPng) flagsPng = `https://flagcdn.com/w320/${cca2}.png`;
      if (!flagsSvg) flagsSvg = `https://flagcdn.com/${cca2}.svg`;
    }

    const population = typeof item.population === "number" ? item.population : 0;
    const area = typeof item.area === "number" ? item.area : 0;

    const region = item.region || item.continent || "Boshqa";
    const subregion = item.subregion || "";

    let capital: string[] = [];
    if (Array.isArray(item.capital)) {
      capital = item.capital.map((val: any) => String(val));
    } else if (typeof item.capital === "string" && item.capital) {
      capital = [item.capital];
    }

    let languages: any = {};
    if (item.languages && typeof item.languages === "object") {
      languages = item.languages;
    }

    let currencies: any = {};
    if (item.currencies && typeof item.currencies === "object") {
      currencies = item.currencies;
    }

    let borders: string[] = [];
    if (Array.isArray(item.borders)) {
      borders = item.borders.map((b: any) => String(b).toUpperCase());
    }

    let latlng: [number, number] = [0, 0];
    if (Array.isArray(item.latlng) && item.latlng.length >= 2) {
      latlng = [Number(item.latlng[0]), Number(item.latlng[1])];
    } else if (item.lat && item.lng) {
      latlng = [Number(item.lat), Number(item.lng)];
    }

    let tld: string[] = [];
    if (Array.isArray(item.tld)) {
      tld = item.tld.map((t: any) => String(t));
    } else if (typeof item.tld === "string" && item.tld) {
      tld = [item.tld];
    }

    let timezones: string[] = [];
    if (Array.isArray(item.timezones)) {
      timezones = item.timezones.map((tz: any) => String(tz));
    }

    let continents: string[] = [];
    if (Array.isArray(item.continents)) {
      continents = item.continents.map((con: any) => String(con));
    } else if (region) {
      continents = [region];
    }

    return {
      name: {
        common: nameCommon,
        official: nameOfficial,
        nativeName: item.name?.nativeName || undefined
      },
      cca3,
      flags: {
        png: flagsPng,
        svg: flagsSvg,
        alt: item.flags?.alt || `${nameCommon} bayrog'i`
      },
      population,
      area,
      region,
      subregion,
      capital,
      languages,
      currencies,
      borders,
      latlng,
      tld,
      timezones,
      continents
    };
  });
}

// Server-side robust fetch function
async function fetchAllFromAPI(): Promise<any[]> {
  const now = Date.now();
  if (cachedCountries.length > 200 && (now - lastFetchTime) < CACHE_TTL) {
    return cachedCountries;
  }

  const sources = [
    "https://restcountries.com/v3.1/all",
    "https://raw.githubusercontent.com/fayazara/restcountries/master/all.json",
    "https://cdn.jsdelivr.net/npm/world-countries@4.0.0/dist/countries.json",
    "https://raw.githubusercontent.com/mledoze/countries/master/dist/countries.json"
  ];

  for (const source of sources) {
    try {
      console.log(`Fetching countries data from reliable source: ${source}...`);
      const res = await fetch(source, { method: "GET" });
      if (!res.ok) {
        throw new Error(`HTTP status ${res.status}`);
      }
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const normalized = normalizeCountries(data);
        if (normalized.length >= 20) {
          cachedCountries = normalized;
          lastFetchTime = now;
          console.log(`Successfully loaded & normalized ${normalized.length} countries from source: ${source}`);
          return cachedCountries;
        }
      }
    } catch (error: any) {
      console.warn(`Source failed: ${source}. Error: ${error.message}`);
    }
  }

  if (cachedCountries.length === 0) {
    console.log("Using server fallback offline dataset (containing major countries).");
    cachedCountries = normalizeCountries(BACKEND_FALLBACK_COUNTRIES);
  }
  return cachedCountries;
}

// REST API Endpoints
app.get("/api/countries", async (req, res) => {
  try {
    const list = await fetchAllFromAPI();
    res.json(list);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to load countries" });
  }
});

app.get("/api/countries/alpha/:code", async (req, res) => {
  try {
    const code = req.params.code.toUpperCase().trim();
    const list = await fetchAllFromAPI();
    const country = list.find((c: any) => c.cca3 === code);
    if (country) {
      return res.json(country);
    }
    
    // If not found in cache, attempt direct fetch as secondary rescue
    try {
      const response = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
      if (response.ok) {
        const item = await response.json();
        const parsed = Array.isArray(item) ? item[0] : item;
        if (parsed) return res.json(parsed);
      }
    } catch {
      // ignore secondary fetch failure
    }

    res.status(404).json({ error: `Country with code ${code} not found` });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Error resolving country code" });
  }
});

// Start server
async function startServer() {
  // Mount Vite middleware for development or serve custom production files
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`WorldExplorer Full-Stack Server running on http://localhost:${PORT}`);
  });
}

startServer();
