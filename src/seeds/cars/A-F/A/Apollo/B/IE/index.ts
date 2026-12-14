import car from '@/seeds/cars/A-F/A/Apollo/B/IE/car.json';
import obtainableVia from '@/seeds/cars/A-F/A/Apollo/B/IE/obtainableVia.json';
import stats from '@/seeds/cars/A-F/A/Apollo/B/IE/stats';
import upgrades from '@/seeds/cars/A-F/A/Apollo/B/IE/upgrades';
import deltas from '@/seeds/cars/A-F/A/Apollo/B/IE/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
