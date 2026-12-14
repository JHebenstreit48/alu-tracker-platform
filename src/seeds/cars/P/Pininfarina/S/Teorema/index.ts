import car from '@/seeds/cars/P/Pininfarina/S/teorema/car.json';
import obtainableVia from '@/seeds/cars/P/Pininfarina/S/teorema/obtainableVia.json';
import stats from '@/seeds/cars/P/Pininfarina/S/teorema/stats';
import upgrades from '@/seeds/cars/P/Pininfarina/S/teorema/upgrades';
import deltas from '@/seeds/cars/P/Pininfarina/S/teorema/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
