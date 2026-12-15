import car from '@/seeds/cars/M-S/M/Maserati/C/Alfieri/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/Maserati/C/Alfieri/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/Maserati/C/Alfieri/stats';
import upgrades from '@/seeds/cars/M-S/M/Maserati/C/Alfieri/upgrades';
import deltas from '@/seeds/cars/M-S/M/Maserati/C/Alfieri/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
