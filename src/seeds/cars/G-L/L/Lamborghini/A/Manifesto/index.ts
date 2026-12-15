import car from '@/seeds/cars/G-L/L/Lamborghini/A/Manifesto/car.json';
import obtainableVia from '@/seeds/cars/G-L/L/Lamborghini/A/Manifesto/obtainableVia.json';
import stats from '@/seeds/cars/G-L/L/Lamborghini/A/Manifesto/stats';
import upgrades from '@/seeds/cars/G-L/L/Lamborghini/A/Manifesto/upgrades';
import deltas from '@/seeds/cars/G-L/L/Lamborghini/A/Manifesto/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
