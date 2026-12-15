import car from '@/seeds/cars/M-S/R/Rimac/S/nevera/car.json';
import obtainableVia from '@/seeds/cars/M-S/R/Rimac/S/nevera/obtainableVia.json';
import stats from '@/seeds/cars/M-S/R/Rimac/S/nevera/stats';
import upgrades from '@/seeds/cars/M-S/R/Rimac/S/nevera/upgrades';
import deltas from '@/seeds/cars/M-S/R/Rimac/S/nevera/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
