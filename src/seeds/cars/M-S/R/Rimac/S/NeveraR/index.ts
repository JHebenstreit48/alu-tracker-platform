import car from '@/seeds/cars/M-S/R/Rimac/S/neveraR/car.json';
import obtainableVia from '@/seeds/cars/M-S/R/Rimac/S/neveraR/obtainableVia.json';
import stats from '@/seeds/cars/M-S/R/Rimac/S/neveraR/stats';
import upgrades from '@/seeds/cars/M-S/R/Rimac/S/neveraR/upgrades';
import deltas from '@/seeds/cars/M-S/R/Rimac/S/neveraR/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
