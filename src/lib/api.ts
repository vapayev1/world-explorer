/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Country } from "../types";

const BASE_URL = "/api/countries";

// High quality fallback dataset in case offline
const FALLBACK_COUNTRIES: Country[] = [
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

export async function getAllCountries(): Promise<Country[]> {
  try {
    const response = await fetch(BASE_URL, {
      method: "GET",
      cache: "default"
    });

    if (!response.ok) {
      throw new Error(`Kutilmagan xatolik yuz berdi: ${response.status}`);
    }

    const data: Country[] = await response.json();
    
    // Alifbo tartibida saralash (name.common bo'yicha)
    return data.sort((a, b) => {
      const nameA = a.name.common.toLowerCase();
      const nameB = b.name.common.toLowerCase();
      return nameA.localeCompare(nameB);
    });
  } catch (error) {
    console.warn("Lokal nusxadan foydalanamiz:", error);
    // Return high quality offline fallback dataset sorted
    return [...FALLBACK_COUNTRIES].sort((a, b) => 
      a.name.common.toLowerCase().localeCompare(b.name.common.toLowerCase())
    );
  }
}

export async function getCountryByCode(code: string): Promise<Country> {
  const trimmedCode = code.trim().toUpperCase();
  try {
    const response = await fetch(`${BASE_URL}/alpha/${trimmedCode}`, {
       method: "GET",
       cache: "default"
    });

    if (!response.ok) {
      throw new Error(`Davlat topilmadi (${trimmedCode}): ${response.status}`);
    }

    const data: Country = await response.json();
    return data;
  } catch (error) {
    console.warn(`Lokal nusxadan izlaymiz (${trimmedCode}):`, error);
    const matched = FALLBACK_COUNTRIES.find(c => c.cca3 === trimmedCode);
    if (matched) {
      return matched;
    }
    throw new Error(`Ushbu kodga ega davlat topilmadi: ${trimmedCode}.`);
  }
}

export async function searchCountries(name: string): Promise<Country[]> {
  const trimmedName = name.trim();
  if (!trimmedName) return [];

  try {
    // Search can be done client-side efficiently over getAllCountries()
    const all = await getAllCountries();
    const query = trimmedName.toLowerCase();
    const matches = all.filter(c => 
      c.name.common.toLowerCase().includes(query) || 
      c.name.official.toLowerCase().includes(query) ||
      c.cca3.toLowerCase().includes(query)
    );
    return matches.sort((a, b) => {
      const nameA = a.name.common.toLowerCase();
      const nameB = b.name.common.toLowerCase();
      return nameA.localeCompare(nameB);
    });
  } catch (error) {
    console.warn(`Lokal nusxadan qidiramiz (${name}):`, error);
    const query = trimmedName.toLowerCase();
    const matches = FALLBACK_COUNTRIES.filter(c => 
      c.name.common.toLowerCase().includes(query) || 
      c.name.official.toLowerCase().includes(query) ||
      c.cca3.toLowerCase().includes(query)
    );
    return matches.sort((a, b) => 
      a.name.common.toLowerCase().localeCompare(b.name.common.toLowerCase())
    );
  }
}
