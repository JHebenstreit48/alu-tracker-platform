import car from '@/seeds/cars/F/Ferrari/S/F80/car.json';
import obtainableVia from '@/seeds/cars/F/Ferrari/S/F80/obtainableVia.json';
import stats from '@/seeds/cars/F/Ferrari/S/F80/stats';
import upgrades from '@/seeds/cars/F/Ferrari/S/F80/upgrades';
import deltas from '@/seeds/cars/F/Ferrari/S/F80/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
