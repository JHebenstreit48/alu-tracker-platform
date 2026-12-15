import car from '@/seeds/cars/M-S/M/McLaren/A/Sabre/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/McLaren/A/Sabre/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/McLaren/A/Sabre/stats';
import upgrades from '@/seeds/cars/M-S/M/McLaren/A/Sabre/upgrades';
import deltas from '@/seeds/cars/M-S/M/McLaren/A/Sabre/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
