import car from '@/seeds/cars/M-S/M/MercedesBenz/A/SilverLightning/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/MercedesBenz/A/SilverLightning/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/MercedesBenz/A/SilverLightning/stats';
import upgrades from '@/seeds/cars/M-S/M/MercedesBenz/A/SilverLightning/upgrades';
import deltas from '@/seeds/cars/M-S/M/MercedesBenz/A/SilverLightning/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};