import car from '@/seeds/cars/G-L/I/InfernoAutomobili/S/SettimoCerchio/car.json';
import obtainableVia from '@/seeds/cars/G-L/I/InfernoAutomobili/S/SettimoCerchio/obtainableVia.json';
import stats from '@/seeds/cars/G-L/I/InfernoAutomobili/S/SettimoCerchio/stats';
import upgrades from '@/seeds/cars/G-L/I/InfernoAutomobili/S/SettimoCerchio/upgrades';
import deltas from '@/seeds/cars/G-L/I/InfernoAutomobili/S/SettimoCerchio/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
