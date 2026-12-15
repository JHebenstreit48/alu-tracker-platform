import car from '@/seeds/cars/M-S/P/Praga/C/Bohema/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Praga/C/Bohema/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Praga/C/Bohema/stats';
import upgrades from '@/seeds/cars/M-S/P/Praga/C/Bohema/upgrades';
import deltas from '@/seeds/cars/M-S/P/Praga/C/Bohema/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};