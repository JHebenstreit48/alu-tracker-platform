import car from '@/seeds/cars/M-S/R/Renault/C/rs01/car.json';
import obtainableVia from '@/seeds/cars/M-S/R/Renault/C/rs01/obtainableVia.json';
import stats from '@/seeds/cars/M-S/R/Renault/C/rs01/stats';
import upgrades from '@/seeds/cars/M-S/R/Renault/C/rs01/upgrades';
import deltas from '@/seeds/cars/M-S/R/Renault/C/rs01/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
