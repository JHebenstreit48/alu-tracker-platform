import car from '@/seeds/cars/M-S/P/Porsche/C/MissionR/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Porsche/C/MissionR/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Porsche/C/MissionR/stats';
import upgrades from '@/seeds/cars/M-S/P/Porsche/C/MissionR/upgrades';
import deltas from '@/seeds/cars/M-S/P/Porsche/C/MissionR/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
