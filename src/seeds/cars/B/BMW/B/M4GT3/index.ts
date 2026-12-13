import car from '@/seeds/cars/B/BMW/B/M4GT3/car.json';
import obtainableVia from '@/seeds/cars/B/BMW/B/M4GT3/obtainableVia.json';
import stats from '@/seeds/cars/B/BMW/B/M4GT3/stats';
import upgrades from '@/seeds/cars/B/BMW/B/M4GT3/upgrades';
import deltas from '@/seeds/cars/B/BMW/B/M4GT3/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
