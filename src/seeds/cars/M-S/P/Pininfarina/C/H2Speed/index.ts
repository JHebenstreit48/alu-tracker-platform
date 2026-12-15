import car from '@/seeds/cars/M-S/P/Pininfarina/C/H2Speed/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Pininfarina/C/H2Speed/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Pininfarina/C/H2Speed/stats';
import upgrades from '@/seeds/cars/M-S/P/Pininfarina/C/H2Speed/upgrades';
import deltas from '@/seeds/cars/M-S/P/Pininfarina/C/H2Speed/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
