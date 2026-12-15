import car from '@/seeds/cars/M-S/R/Rimac/A/ConceptOne/car.json';
import obtainableVia from '@/seeds/cars/M-S/R/Rimac/A/ConceptOne/obtainableVia.json';
import stats from '@/seeds/cars/M-S/R/Rimac/A/ConceptOne/stats';
import upgrades from '@/seeds/cars/M-S/R/Rimac/A/ConceptOne/upgrades';
import deltas from '@/seeds/cars/M-S/R/Rimac/A/ConceptOne/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
