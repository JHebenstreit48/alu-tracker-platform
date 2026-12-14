import car from '@/seeds/cars/R/Rimac/S/conceptS/car.json';
import obtainableVia from '@/seeds/cars/R/Rimac/S/conceptS/obtainableVia.json';
import stats from '@/seeds/cars/R/Rimac/S/conceptS/stats';
import upgrades from '@/seeds/cars/R/Rimac/S/conceptS/upgrades';
import deltas from '@/seeds/cars/R/Rimac/S/conceptS/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
