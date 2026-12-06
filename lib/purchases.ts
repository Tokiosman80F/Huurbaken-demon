// Fictional recent purchases (labelled as such on the page). Coordinates are city centres.
export const purchases = [
  { id: "krefeld", lat: 51.333, lng: 6.562, units: 6, price: 729_000, weeks: 8, image: "buy-building" },
  { id: "essen", lat: 51.455, lng: 7.011, units: 4, price: 585_000, weeks: 9, image: "buy-mixed-use" },
  { id: "hannover", lat: 52.375, lng: 9.732, units: 1, price: 214_000, weeks: 6, image: "buy-apartment" },
  { id: "bielefeld", lat: 52.03, lng: 8.532, units: 2, price: 342_000, weeks: 7, image: "buy-inherited" },
  { id: "koblenz", lat: 50.356, lng: 7.594, units: 8, price: 806_000, weeks: 10, image: "buy-arrears" },
  { id: "mainz", lat: 49.992, lng: 8.247, units: 9, price: 1_140_000, weeks: 9, image: "buy-renovation" },
] as const;

export type Purchase = (typeof purchases)[number];
