import car from '@/seeds/cars/R/Raesr/S/tartarus/car.json';
import obtainableVia from '@/seeds/cars/R/Raesr/S/tartarus/obtainableVia.json';
import stats from '@/seeds/cars/R/Raesr/S/tartarus/stats';
import upgrades from '@/seeds/cars/R/Raesr/S/tartarus/upgrades';
import deltas from '@/seeds/cars/R/Raesr/S/tartarus/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
