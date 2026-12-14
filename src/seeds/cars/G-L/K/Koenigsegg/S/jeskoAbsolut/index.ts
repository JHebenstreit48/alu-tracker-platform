import car from '@/seeds/cars/K/Koenigsegg/S/jeskoAbsolut/car.json';
import obtainableVia from '@/seeds/cars/K/Koenigsegg/S/jeskoAbsolut/obtainableVia.json';
import stats from '@/seeds/cars/K/Koenigsegg/S/jeskoAbsolut/stats';
import upgrades from '@/seeds/cars/K/Koenigsegg/S/jeskoAbsolut/upgrades';
import deltas from '@/seeds/cars/K/Koenigsegg/S/jeskoAbsolut/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
