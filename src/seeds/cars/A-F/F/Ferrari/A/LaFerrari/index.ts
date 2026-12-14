import car from '@/seeds/cars/F/Ferrari/A/LaFerrari/car.json';
import obtainableVia from '@/seeds/cars/F/Ferrari/A/LaFerrari/obtainableVia.json';
import stats from '@/seeds/cars/F/Ferrari/A/LaFerrari/stats';
import upgrades from '@/seeds/cars/F/Ferrari/A/LaFerrari/upgrades';
import deltas from '@/seeds/cars/F/Ferrari/A/LaFerrari/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
