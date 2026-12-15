import car from '@/seeds/cars/G-L/K/Koenigsegg/S/jeskoAbsolut/car.json';
import obtainableVia from '@/seeds/cars/G-L/K/Koenigsegg/S/jeskoAbsolut/obtainableVia.json';
import stats from '@/seeds/cars/G-L/K/Koenigsegg/S/jeskoAbsolut/stats';
import upgrades from '@/seeds/cars/G-L/K/Koenigsegg/S/jeskoAbsolut/upgrades';
import deltas from '@/seeds/cars/G-L/K/Koenigsegg/S/jeskoAbsolut/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
