import car from '@/seeds/cars/K/Kepler/B/Motion/car.json';
import obtainableVia from '@/seeds/cars/K/Kepler/B/Motion/obtainableVia.json';
import stats from '@/seeds/cars/K/Kepler/B/Motion/stats';
import upgrades from '@/seeds/cars/K/Kepler/B/Motion/upgrades';
import deltas from '@/seeds/cars/K/Kepler/B/Motion/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
