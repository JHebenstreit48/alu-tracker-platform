import car from '@/seeds/cars/M-S/P/Porsche/C/PanameraTurboS/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Porsche/C/PanameraTurboS/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Porsche/C/PanameraTurboS/stats';
import upgrades from '@/seeds/cars/M-S/P/Porsche/C/PanameraTurboS/upgrades';
import deltas from '@/seeds/cars/M-S/P/Porsche/C/PanameraTurboS/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
