import car from '@/seeds/cars/F/Ford/B/GTMkII/car.json';
import obtainableVia from '@/seeds/cars/F/Ford/B/GTMkII/obtainableVia.json';
import stats from '@/seeds/cars/F/Ford/B/GTMkII/stats';
import upgrades from '@/seeds/cars/F/Ford/B/GTMkII/upgrades';
import deltas from '@/seeds/cars/F/Ford/B/GTMkII/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
