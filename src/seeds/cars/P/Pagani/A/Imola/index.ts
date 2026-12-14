import car from '@/seeds/cars/P/Pagani/A/imola/car.json';
import obtainableVia from '@/seeds/cars/P/Pagani/A/imola/obtainableVia.json';
import stats from '@/seeds/cars/P/Pagani/A/imola/stats';
import upgrades from '@/seeds/cars/P/Pagani/A/imola/upgrades';
import deltas from '@/seeds/cars/P/Pagani/A/imola/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
