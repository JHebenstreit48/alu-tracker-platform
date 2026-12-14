import car from '@/seeds/cars/A-F/A/Apollo/B/N/car.json';
import obtainableVia from '@/seeds/cars/A-F/A/Apollo/B/N/obtainableVia.json';
import stats from '@/seeds/cars/A-F/A/Apollo/B/N/stats';
import upgrades from '@/seeds/cars/A-F/A/Apollo/B/N/upgrades';
import deltas from '@/seeds/cars/A-F/A/Apollo/B/N/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
