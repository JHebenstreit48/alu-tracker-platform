import car from '@/seeds/cars/A-F/B/BMW/C/M4GTS/car.json';
import obtainableVia from '@/seeds/cars/A-F/B/BMW/C/M4GTS/obtainableVia.json';
import stats from '@/seeds/cars/A-F/B/BMW/C/M4GTS/stats';
import upgrades from '@/seeds/cars/A-F/B/BMW/C/M4GTS/upgrades';
import deltas from '@/seeds/cars/A-F/B/BMW/C/M4GTS/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
