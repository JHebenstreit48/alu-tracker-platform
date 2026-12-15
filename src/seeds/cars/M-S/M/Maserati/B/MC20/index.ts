import car from '@/seeds/cars/M-S/M/Maserati/B/MC20/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/Maserati/B/MC20/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/Maserati/B/MC20/stats';
import upgrades from '@/seeds/cars/M-S/M/Maserati/B/MC20/upgrades';
import deltas from '@/seeds/cars/M-S/M/Maserati/B/MC20/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
