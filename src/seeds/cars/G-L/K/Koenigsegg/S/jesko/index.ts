import car from '@/seeds/cars/K/Koenigsegg/S/jesko/car.json';
import obtainableVia from '@/seeds/cars/K/Koenigsegg/S/jesko/obtainableVia.json';
import stats from '@/seeds/cars/K/Koenigsegg/S/jesko/stats';
import upgrades from '@/seeds/cars/K/Koenigsegg/S/jesko/upgrades';
import deltas from '@/seeds/cars/K/Koenigsegg/S/jesko/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
