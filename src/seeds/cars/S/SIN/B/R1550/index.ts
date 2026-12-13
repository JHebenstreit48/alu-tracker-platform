import car from '@/seeds/cars/S/SIN/B/R1550/car.json';
import obtainableVia from '@/seeds/cars/S/SIN/B/R1550/obtainableVia.json';
import stats from '@/seeds/cars/S/SIN/B/R1550/stats';
import upgrades from '@/seeds/cars/S/SIN/B/R1550/upgrades';
import deltas from '@/seeds/cars/S/SIN/B/R1550/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};