import car from '@/seeds/cars/M-S/R/Renault/D/dezir/car.json';
import obtainableVia from '@/seeds/cars/M-S/R/Renault/D/dezir/obtainableVia.json';
import stats from '@/seeds/cars/M-S/R/Renault/D/dezir/stats';
import upgrades from '@/seeds/cars/M-S/R/Renault/D/dezir/upgrades';
import deltas from '@/seeds/cars/M-S/R/Renault/D/dezir/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
