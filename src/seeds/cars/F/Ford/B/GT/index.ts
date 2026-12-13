import car from '@/seeds/cars/F/Ford/B/GT/car.json';
import obtainableVia from '@/seeds/cars/F/Ford/B/GT/obtainableVia.json';
import stats from '@/seeds/cars/F/Ford/B/GT/stats';
import upgrades from '@/seeds/cars/F/Ford/B/GT/upgrades';
import deltas from '@/seeds/cars/F/Ford/B/GT/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
