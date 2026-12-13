import car from '@/seeds/cars/R/Renault/C/rs01/car.json';
import obtainableVia from '@/seeds/cars/R/Renault/C/rs01/obtainableVia.json';
import stats from '@/seeds/cars/R/Renault/C/rs01/stats';
import upgrades from '@/seeds/cars/R/Renault/C/rs01/upgrades';
import deltas from '@/seeds/cars/R/Renault/C/rs01/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
