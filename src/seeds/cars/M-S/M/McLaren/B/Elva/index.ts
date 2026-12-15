import car from '@/seeds/cars/M-S/M/McLaren/B/Elva/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/McLaren/B/Elva/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/McLaren/B/Elva/stats';
import upgrades from '@/seeds/cars/M-S/M/McLaren/B/Elva/upgrades';
import deltas from '@/seeds/cars/M-S/M/McLaren/B/Elva/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
