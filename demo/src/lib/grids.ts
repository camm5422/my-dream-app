/* Country data for the grid activities, from content/data/grids.json. */
import raw from "../../content/data/grids.json";

export type Country = (typeof raw.countries)[number];

export const countries: Country[] = raw.countries;
export const countryById = (id: string) => countries.find((c) => c.id === id) ?? countries[0];
