import { PROJECTS, type Category, type Company, type Project } from "../lib/constants";

export type Place = "all" | Category | Company;

export const CATEGORIES: Category[] = ["team", "personal", "shopify"];

export function inPlace(p: Project, place: Place) {
  if (place === "all") return true;
  if ((CATEGORIES as string[]).includes(place)) return p.category === place;
  return p.company === place;
}

export const countIn = (place: Place) => PROJECTS.filter((p) => inPlace(p, place)).length;
