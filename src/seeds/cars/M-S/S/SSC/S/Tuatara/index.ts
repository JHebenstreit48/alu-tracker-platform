import car from '@/seeds/cars/M-S/S/SSC/S/tuatara/car.json';
import obtainableVia from '@/seeds/cars/M-S/S/SSC/S/tuatara/obtainableVia.json';
import stats from '@/seeds/cars/M-S/S/SSC/S/tuatara/stats';
import upgrades from '@/seeds/cars/M-S/S/SSC/S/tuatara/upgrades';
import deltas from '@/seeds/cars/M-S/S/SSC/S/tuatara/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
