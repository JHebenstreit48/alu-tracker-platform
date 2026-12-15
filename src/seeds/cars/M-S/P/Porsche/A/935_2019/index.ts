import car from '@/seeds/cars/M-S/P/Porsche/A/935_2019/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Porsche/A/935_2019/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Porsche/A/935_2019/stats';
import upgrades from '@/seeds/cars/M-S/P/Porsche/A/935_2019/upgrades';
import deltas from '@/seeds/cars/M-S/P/Porsche/A/935_2019/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
