import car from '@/seeds/cars/A-F/D/DSAutomobiles/D/DSETense/car.json';
import obtainableVia from '@/seeds/cars/A-F/D/DSAutomobiles/D/DSETense/obtainableVia.json';
import stats from '@/seeds/cars/A-F/D/DSAutomobiles/D/DSETense/stats';
import upgrades from '@/seeds/cars/A-F/D/DSAutomobiles/D/DSETense/upgrades';
import deltas from '@/seeds/cars/A-F/D/DSAutomobiles/D/DSETense/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
