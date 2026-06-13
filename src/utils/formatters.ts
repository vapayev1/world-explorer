/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Currencies, Languages } from "../types";

/**
 * Raqamlarni chiroyli ko'rinishda formatlash (masalan: 36000000 -> "36,000,000")
 */
export function formatNumber(num: number | undefined): string {
  if (num === undefined || isNaN(num)) return "0";
  return new Intl.NumberFormat("uz-UZ").format(num);
}

/**
 * Maydonni km² sifatida formatlash
 */
export function formatArea(area: number | undefined): string {
  if (area === undefined || isNaN(area)) return "0 km²";
  return `${formatNumber(area)} km²`;
}

/**
 * Valyutalarni bitta tekstga aylantirish (masalan: "Uzbekistani soʻm (лв)")
 */
export function formatCurrencies(currencies: Currencies | undefined): string {
  if (!currencies) return "Mavjud emas";
  
  return Object.values(currencies)
    .map((currency) => {
      const parts = [];
      if (currency.name) parts.push(currency.name);
      if (currency.symbol) parts.push(`(${currency.symbol})`);
      return parts.join(" ");
    })
    .join(", ");
}

/**
 * Tillarni bitta tekstga aylantirish (masalan: "O'zbekcha, Ruscha")
 */
export function formatLanguages(languages: Languages | undefined): string {
  if (!languages) return "Mavjud emas";
  return Object.values(languages).join(", ");
}

/**
 * Poytaxtni bitta tekstga aylantirish
 */
export function formatCapital(capital: string[] | undefined): string {
  if (!capital || capital.length === 0) return "Mavjud emas";
  return capital.join(", ");
}
