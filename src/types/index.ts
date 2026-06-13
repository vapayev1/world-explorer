/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Name {
  common: string;
  official: string;
  nativeName?: {
    [key: string]: {
      official: string;
      common: string;
    };
  };
}

export interface Flags {
  png: string;
  svg: string;
  alt?: string;
}

export interface Currency {
  name: string;
  symbol: string;
}

export interface Currencies {
  [key: string]: Currency;
}

export interface Languages {
  [key: string]: string;
}

export interface Country {
  name: Name;
  cca3: string;
  flags: Flags;
  population: number;
  area: number;
  region: string;
  subregion?: string;
  capital?: string[];
  languages?: Languages;
  currencies?: Currencies;
  borders?: string[];
  latlng: [number, number];
  tld?: string[];
  timezones?: string[];
  continents?: string[];
}
