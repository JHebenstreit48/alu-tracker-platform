import car from '@/seeds/cars/F/Ferrari/B/488GTB/car.json';
import obtainableVia from '@/seeds/cars/F/Ferrari/B/488GTB/obtainableVia.json';
import stats from '@/seeds/cars/F/Ferrari/B/488GTB/stats';
import upgrades from '@/seeds/cars/F/Ferrari/B/488GTB/upgrades';
import deltas from '@/seeds/cars/F/Ferrari/B/488GTB/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
