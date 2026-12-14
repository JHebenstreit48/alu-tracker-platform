import car from '@/seeds/cars/G-L/K/Koenigsegg/S/Gemera/car.json';
import obtainableVia from '@/seeds/cars/G-L/K/Koenigsegg/S/Gemera/obtainableVia.json';
import stats from '@/seeds/cars/G-L/K/Koenigsegg/S/Gemera/stats';
import upgrades from '@/seeds/cars/G-L/K/Koenigsegg/S/Gemera/upgrades';
import deltas from '@/seeds/cars/G-L/K/Koenigsegg/S/Gemera/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
