import car from '@/seeds/cars/M-S/P/Pininfarina/S/teorema/car.json';
import obtainableVia from '@/seeds/cars/M-S/P/Pininfarina/S/teorema/obtainableVia.json';
import stats from '@/seeds/cars/M-S/P/Pininfarina/S/teorema/stats';
import upgrades from '@/seeds/cars/M-S/P/Pininfarina/S/teorema/upgrades';
import deltas from '@/seeds/cars/M-S/P/Pininfarina/S/teorema/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
