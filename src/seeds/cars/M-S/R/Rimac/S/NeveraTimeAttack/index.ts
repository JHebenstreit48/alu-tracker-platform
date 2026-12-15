import car from '@/seeds/cars/M-S/R/Rimac/S/neveraTimeAttack/car.json';
import obtainableVia from '@/seeds/cars/M-S/R/Rimac/S/neveraTimeAttack/obtainableVia.json';
import stats from '@/seeds/cars/M-S/R/Rimac/S/neveraTimeAttack/stats';
import upgrades from '@/seeds/cars/M-S/R/Rimac/S/neveraTimeAttack/upgrades';
import deltas from '@/seeds/cars/M-S/R/Rimac/S/neveraTimeAttack/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
