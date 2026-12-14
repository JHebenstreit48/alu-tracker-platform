import car from '@/seeds/cars/A-F/F/Ferrari/B/Roma/car.json';
import obtainableVia from '@/seeds/cars/A-F/F/Ferrari/B/Roma/obtainableVia.json';
import stats from '@/seeds/cars/A-F/F/Ferrari/B/Roma/stats';
import upgrades from '@/seeds/cars/A-F/F/Ferrari/B/Roma/upgrades';
import deltas from '@/seeds/cars/A-F/F/Ferrari/B/Roma/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
