import car from '@/seeds/cars/L/Lamborghini/A/SC20/car.json';
import obtainableVia from '@/seeds/cars/L/Lamborghini/A/SC20/obtainableVia.json';
import stats from '@/seeds/cars/L/Lamborghini/A/SC20/stats';
import upgrades from '@/seeds/cars/L/Lamborghini/A/SC20/upgrades';
import deltas from '@/seeds/cars/L/Lamborghini/A/SC20/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
