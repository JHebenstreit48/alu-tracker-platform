import car from '@/seeds/cars/M-S/M/MercedesBenz/B/SLRMcLaren/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/MercedesBenz/B/SLRMcLaren/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/MercedesBenz/B/SLRMcLaren/stats';
import upgrades from '@/seeds/cars/M-S/M/MercedesBenz/B/SLRMcLaren/upgrades';
import deltas from '@/seeds/cars/M-S/M/MercedesBenz/B/SLRMcLaren/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};