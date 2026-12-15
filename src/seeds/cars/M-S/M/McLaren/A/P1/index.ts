import car from '@/seeds/cars/M-S/M/McLaren/A/P1/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/McLaren/A/P1/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/McLaren/A/P1/stats';
import upgrades from '@/seeds/cars/M-S/M/McLaren/A/P1/upgrades';
import deltas from '@/seeds/cars/M-S/M/McLaren/A/P1/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
