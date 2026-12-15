import car from '@/seeds/cars/M-S/P/Porsche/D/TaycanTurboS/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Porsche/D/TaycanTurboS/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Porsche/D/TaycanTurboS/stats';
import upgrades from '@/seeds/cars/M-S/P/Porsche/D/TaycanTurboS/upgrades';
import deltas from '@/seeds/cars/M-S/P/Porsche/D/TaycanTurboS/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
