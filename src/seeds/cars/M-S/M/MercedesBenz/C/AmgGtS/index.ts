import car from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtS/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtS/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtS/stats';
import upgrades from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtS/upgrades';
import deltas from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtS/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};