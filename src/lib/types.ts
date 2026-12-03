export type CategorySlug =
  | "tractors"
  | "implements"
  | "harvesters"
  | "walking-tractors"
  | "micro-tillers"
  | "diesel-engines";

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  category: CategorySlug;
  name: string;
  model: string;
  tagline: string;
  description: string;
  image: string;
  gallery?: string[];
  hp?: number;
  hpLabel?: string;
  specs: Spec[];
  features: string[];
  applications: string[];
  featured?: boolean;
  badge?: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  range: string;
  description: string;
  intro: string;
  image: string;
  applications: string[];
}

export interface RfqItem {
  slug: string;
  qty: number;
}
