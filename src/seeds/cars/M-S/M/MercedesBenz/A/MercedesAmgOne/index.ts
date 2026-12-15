import car from '@/seeds/cars/M-S/M/MercedesBenz/A/MercedesAmgOne/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/MercedesBenz/A/MercedesAmgOne/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/MercedesBenz/A/MercedesAmgOne/stats';
import upgrades from '@/seeds/cars/M-S/M/MercedesBenz/A/MercedesAmgOne/upgrades';
import deltas from '@/seeds/cars/M-S/M/MercedesBenz/A/MercedesAmgOne/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};