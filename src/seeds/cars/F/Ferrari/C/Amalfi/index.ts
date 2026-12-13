import car from '@/seeds/cars/F/Ferrari/C/Amalfi/car.json';
import obtainableVia from '@/seeds/cars/F/Ferrari/C/Amalfi/obtainableVia.json';
import stats from '@/seeds/cars/F/Ferrari/C/Amalfi/stats';
import upgrades from '@/seeds/cars/F/Ferrari/C/Amalfi/upgrades';
import deltas from '@/seeds/cars/F/Ferrari/C/Amalfi/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
