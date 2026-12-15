import car from '@/seeds/cars/M-S/M/McLaren/B/SolusGT/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/McLaren/B/SolusGT/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/McLaren/B/SolusGT/stats';
import upgrades from '@/seeds/cars/M-S/M/McLaren/B/SolusGT/upgrades';
import deltas from '@/seeds/cars/M-S/M/McLaren/B/SolusGT/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
