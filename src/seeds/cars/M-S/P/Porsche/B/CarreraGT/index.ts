import car from '@/seeds/cars/M-S/P/Porsche/B/CarreraGT/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Porsche/B/CarreraGT/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Porsche/B/CarreraGT/stats';
import upgrades from '@/seeds/cars/M-S/P/Porsche/B/CarreraGT/upgrades';
import deltas from '@/seeds/cars/M-S/P/Porsche/B/CarreraGT/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
