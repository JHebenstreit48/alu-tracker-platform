export type GarageCar = {
  order: number | null;
  carClass: string;
  name: string;
  key: string;
  folder: string;
};

// Missing numbers as ranges ("6-15, 17") plus how many there are
export type GarageGaps = { text: string; count: number };