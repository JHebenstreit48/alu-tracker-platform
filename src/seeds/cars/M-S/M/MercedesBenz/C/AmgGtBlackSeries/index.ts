import car from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtBlackSeries/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtBlackSeries/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtBlackSeries/stats';
import upgrades from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtBlackSeries/upgrades';
import deltas from '@/seeds/cars/M-S/M/MercedesBenz/C/AmgGtBlackSeries/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};