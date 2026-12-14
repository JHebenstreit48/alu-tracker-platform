import car from '@/seeds/cars/K/Koenigsegg/S/AgeraRS/car.json';
import obtainableVia from '@/seeds/cars/K/Koenigsegg/S/AgeraRS/obtainableVia.json';
import stats from '@/seeds/cars/K/Koenigsegg/S/AgeraRS/stats';
import upgrades from '@/seeds/cars/K/Koenigsegg/S/AgeraRS/upgrades';
import deltas from '@/seeds/cars/K/Koenigsegg/S/AgeraRS/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
