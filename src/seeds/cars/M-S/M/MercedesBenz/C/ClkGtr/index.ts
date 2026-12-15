import car from '@/seeds/cars/M-S/M/MercedesBenz/C/ClkGtr/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/MercedesBenz/C/ClkGtr/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/MercedesBenz/C/ClkGtr/stats';
import upgrades from '@/seeds/cars/M-S/M/MercedesBenz/C/ClkGtr/upgrades';
import deltas from '@/seeds/cars/M-S/M/MercedesBenz/C/ClkGtr/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};