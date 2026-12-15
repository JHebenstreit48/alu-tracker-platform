import car from '@/seeds/cars/Z/Zenvo/B/tsrs/car.json';
import obtainableVia from '@/seeds/cars/Z/Zenvo/B/tsrs/obtainableVia.json';
import stats from '@/seeds/cars/Z/Zenvo/B/tsrs/stats';
import upgrades from '@/seeds/cars/Z/Zenvo/B/tsrs/upgrades';
import deltas from '@/seeds/cars/Z/Zenvo/B/tsrs/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
