import car from '@/seeds/cars/F/Ferrari/B/F50/car.json';
import obtainableVia from '@/seeds/cars/F/Ferrari/B/F50/obtainableVia.json';
import stats from '@/seeds/cars/F/Ferrari/B/F50/stats';
import upgrades from '@/seeds/cars/F/Ferrari/B/F50/upgrades';
import deltas from '@/seeds/cars/F/Ferrari/B/F50/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
