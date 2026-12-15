import car from '@/seeds/cars/M-S/M/McLaren/S/Senna/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/McLaren/S/Senna/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/McLaren/S/Senna/stats';
import upgrades from '@/seeds/cars/M-S/M/McLaren/S/Senna/upgrades';
import deltas from '@/seeds/cars/M-S/M/McLaren/S/Senna/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
