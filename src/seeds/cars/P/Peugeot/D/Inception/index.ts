import car from '@/seeds/cars/P/Peugeot/D/Inception/car.json';
import obtainableVia from '@/seeds/cars/P/Peugeot/D/Inception/obtainableVia.json';
import stats from '@/seeds/cars/P/Peugeot/D/Inception/stats';
import upgrades from '@/seeds/cars/P/Peugeot/D/Inception/upgrades';
import deltas from '@/seeds/cars/P/Peugeot/D/Inception/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
