import car from '@/seeds/cars/M-S/P/Peugeot/A/Onyx/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Peugeot/A/Onyx/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Peugeot/A/Onyx/stats';
import upgrades from '@/seeds/cars/M-S/P/Peugeot/A/Onyx/upgrades';
import deltas from '@/seeds/cars/M-S/P/Peugeot/A/Onyx/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
