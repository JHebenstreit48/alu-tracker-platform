import car from '@/seeds/cars/D/DSAutomobiles/D/DSETensePerformance/car.json';
import obtainableVia from '@/seeds/cars/D/DSAutomobiles/D/DSETensePerformance/obtainableVia.json';
import stats from '@/seeds/cars/D/DSAutomobiles/D/DSETensePerformance/stats';
import upgrades from '@/seeds/cars/D/DSAutomobiles/D/DSETensePerformance/upgrades';
import deltas from '@/seeds/cars/D/DSAutomobiles/D/DSETensePerformance/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
