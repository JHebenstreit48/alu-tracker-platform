import car from '@/seeds/cars/P/Peugeot/D/SR1/car.json';
import obtainableVia from '@/seeds/cars/P/Peugeot/D/SR1/obtainableVia.json';
import stats from '@/seeds/cars/P/Peugeot/D/SR1/stats';
import upgrades from '@/seeds/cars/P/Peugeot/D/SR1/upgrades';
import deltas from '@/seeds/cars/P/Peugeot/D/SR1/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
