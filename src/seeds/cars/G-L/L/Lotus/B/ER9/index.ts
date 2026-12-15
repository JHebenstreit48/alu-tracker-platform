import car from '@/seeds/cars/G-L/L/Lotus/B/ER9/car.json';
import obtainableVia from '@/seeds/cars/G-L/L/Lotus/B/ER9/obtainableVia.json';
import stats from '@/seeds/cars/G-L/L/Lotus/B/ER9/stats';
import upgrades from '@/seeds/cars/G-L/L/Lotus/B/ER9/upgrades';
import deltas from '@/seeds/cars/G-L/L/Lotus/B/ER9/deltas';

export default { ...car, ...obtainableVia, ...stats, ...upgrades, ...deltas };