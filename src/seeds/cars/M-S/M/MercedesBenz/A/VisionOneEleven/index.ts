import car from '@/seeds/cars/M-S/M/MercedesBenz/A/VisionOneEleven/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/MercedesBenz/A/VisionOneEleven/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/MercedesBenz/A/VisionOneEleven/stats';
import upgrades from '@/seeds/cars/M-S/M/MercedesBenz/A/VisionOneEleven/upgrades';
import deltas from '@/seeds/cars/M-S/M/MercedesBenz/A/VisionOneEleven/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};