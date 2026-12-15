import car from '@/seeds/cars/M-S/R/Rimac/S/conceptS/car.json';
import obtainableVia from '@/seeds/cars/M-S/R/Rimac/S/conceptS/obtainableVia.json';
import stats from '@/seeds/cars/M-S/R/Rimac/S/conceptS/stats';
import upgrades from '@/seeds/cars/M-S/R/Rimac/S/conceptS/upgrades';
import deltas from '@/seeds/cars/M-S/R/Rimac/S/conceptS/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
