import car from '@/seeds/cars/M-S/N/Nissan/D/LeafNismoRC/car.json';
import obtainableVia from '@/seeds/cars/M-S/N/Nissan/D/LeafNismoRC/obtainableVia.json';
import stats from '@/seeds/cars/M-S/N/Nissan/D/LeafNismoRC/stats';
import upgrades from '@/seeds/cars/M-S/N/Nissan/D/LeafNismoRC/upgrades';
import deltas from '@/seeds/cars/M-S/N/Nissan/D/LeafNismoRC/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
