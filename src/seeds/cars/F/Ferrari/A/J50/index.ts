import car from '@/seeds/cars/F/Ferrari/A/J50/car.json';
import obtainableVia from '@/seeds/cars/F/Ferrari/A/J50/obtainableVia.json';
import stats from '@/seeds/cars/F/Ferrari/A/J50/stats';
import upgrades from '@/seeds/cars/F/Ferrari/A/J50/upgrades';
import deltas from '@/seeds/cars/F/Ferrari/A/J50/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
