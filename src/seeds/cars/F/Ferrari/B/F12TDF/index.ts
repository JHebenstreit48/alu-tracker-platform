import car from '@/seeds/cars/F/Ferrari/B/F12TDF/car.json';
import obtainableVia from '@/seeds/cars/F/Ferrari/B/F12TDF/obtainableVia.json';
import stats from '@/seeds/cars/F/Ferrari/B/F12TDF/stats';
import upgrades from '@/seeds/cars/F/Ferrari/B/F12TDF/upgrades';
import deltas from '@/seeds/cars/F/Ferrari/B/F12TDF/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
