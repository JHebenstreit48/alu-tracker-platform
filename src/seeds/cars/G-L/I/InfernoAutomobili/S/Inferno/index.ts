import car from '@/seeds/cars/G-L/I/InfernoAutomobili/S/Inferno/car.json';
import obtainableVia from '@/seeds/cars/G-L/I/InfernoAutomobili/S/Inferno/obtainableVia.json';
import stats from '@/seeds/cars/G-L/I/InfernoAutomobili/S/Inferno/stats';
import upgrades from '@/seeds/cars/G-L/I/InfernoAutomobili/S/Inferno/upgrades';
import deltas from '@/seeds/cars/G-L/I/InfernoAutomobili/S/Inferno/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
