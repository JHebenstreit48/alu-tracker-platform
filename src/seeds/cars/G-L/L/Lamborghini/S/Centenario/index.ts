import car from '@/seeds/cars/G-L/L/Lamborghini/S/Centenario/car.json';
import obtainableVia from '@/seeds/cars/G-L/L/Lamborghini/S/Centenario/obtainableVia.json'
import stats from '@/seeds/cars/G-L/L/Lamborghini/S/Centenario/stats';
import upgrades from '@/seeds/cars/G-L/L/Lamborghini/S/Centenario/upgrades';
import deltas from '@/seeds/cars/G-L/L/Lamborghini/S/Centenario/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
