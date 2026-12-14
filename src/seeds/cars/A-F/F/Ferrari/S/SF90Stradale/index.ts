import car from '@/seeds/cars/A-F/F/Ferrari/S/SF90Stradale/car.json';
import obtainableVia from '@/seeds/cars/A-F/F/Ferrari/S/SF90Stradale/obtainableVia.json';
import stats from '@/seeds/cars/A-F/F/Ferrari/S/SF90Stradale/stats';
import upgrades from '@/seeds/cars/A-F/F/Ferrari/S/SF90Stradale/upgrades';
import deltas from '@/seeds/cars/A-F/F/Ferrari/S/SF90Stradale/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
