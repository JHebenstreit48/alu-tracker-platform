import car from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS/stats';
import upgrades from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS/upgrades';
import deltas from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
