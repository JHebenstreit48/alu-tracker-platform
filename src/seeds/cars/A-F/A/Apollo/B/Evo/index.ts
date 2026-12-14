import car from '@/seeds/cars/A-F/A/Apollo/B/Evo/car.json';
import obtainableVia from '@/seeds/cars/A-F/A/Apollo/B/Evo/obtainableVia.json';
import stats from '@/seeds/cars/A-F/A/Apollo/B/Evo/stats';
import upgrades from '@/seeds/cars/A-F/A/Apollo/B/Evo/upgrades';
import deltas from '@/seeds/cars/A-F/A/Apollo/B/Evo/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
