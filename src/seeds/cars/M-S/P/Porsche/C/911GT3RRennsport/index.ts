import car from '@/seeds/cars/M-S/P/Porsche/C/911GT3RRennsport/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Porsche/C/911GT3RRennsport/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Porsche/C/911GT3RRennsport/stats';
import upgrades from '@/seeds/cars/M-S/P/Porsche/C/911GT3RRennsport/upgrades';
import deltas from '@/seeds/cars/M-S/P/Porsche/C/911GT3RRennsport/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
