import car from '@/seeds/cars/G-L/H/Hennessey/S/VenomGT/car.json';
import obtainableVia from '@/seeds/cars/G-L/H/Hennessey/S/VenomGT/obtainableVia.json';
import stats from '@/seeds/cars/G-L/H/Hennessey/S/VenomGT/stats';
import upgrades from '@/seeds/cars/G-L/H/Hennessey/S/VenomGT/upgrades';
import deltas from '@/seeds/cars/G-L/H/Hennessey/S/VenomGT/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
