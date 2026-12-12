
export const CURRENT_UPDATE = 'December 2026';

export const NEW_UPDATE_CARS = [
  { brand: 'Aston Martin', model: 'Valiant' },
  { brand: 'Bertone', model: 'Runabout' },
  { brand: 'Ferrari', model: 'Amalfi' },
  { brand: 'Ford', model: 'GT MK IV TMNT Edition' },
  { brand: 'Koenigsegg', model: "Sadair's Spear" },
  { brand: 'Lamborghini', model: 'Manifesto' },
  { brand: 'Peugeot', model: 'Inception' },
  { brand: 'Porsche', model: '963' },
] as const;

// Cars are grouped by the update they were introduced in, not when they become obtainable.