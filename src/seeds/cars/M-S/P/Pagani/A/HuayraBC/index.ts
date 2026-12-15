import car from '@/seeds/cars/M-S/P/Pagani/A/HuayraBC/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Pagani/A/HuayraBC/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Pagani/A/HuayraBC/stats';
import upgrades from '@/seeds/cars/M-S/P/Pagani/A/HuayraBC/upgrades';
import deltas from '@/seeds/cars/M-S/P/Pagani/A/HuayraBC/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
