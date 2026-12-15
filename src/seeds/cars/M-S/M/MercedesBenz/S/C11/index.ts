import car from '@/seeds/cars/M-S/M/MercedesBenz/S/C11/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/MercedesBenz/S/C11/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/MercedesBenz/S/C11/stats';
import upgrades from '@/seeds/cars/M-S/M/MercedesBenz/S/C11/upgrades';
import deltas from '@/seeds/cars/M-S/M/MercedesBenz/S/C11/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
