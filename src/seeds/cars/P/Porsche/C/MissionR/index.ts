import car from '@/seeds/cars/P/Porsche/C/MissionR/car.json';
import obtainableVia from '@/seeds/cars/P/Porsche/C/MissionR/obtainableVia.json';
import stats from '@/seeds/cars/P/Porsche/C/MissionR/stats';
import upgrades from '@/seeds/cars/P/Porsche/C/MissionR/upgrades';
import deltas from '@/seeds/cars/P/Porsche/C/MissionR/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
