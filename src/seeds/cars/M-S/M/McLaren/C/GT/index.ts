import car from '@/seeds/cars/M-S/M/McLaren/C/GT/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/McLaren/C/GT/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/McLaren/C/GT/stats';
import upgrades from '@/seeds/cars/M-S/M/McLaren/C/GT/upgrades';
import deltas from '@/seeds/cars/M-S/M/McLaren/C/GT/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
