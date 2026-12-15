import car from '@/seeds/cars/M-S/M/McLaren/B/F1LM/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/McLaren/B/F1LM/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/McLaren/B/F1LM/stats';
import upgrades from '@/seeds/cars/M-S/M/McLaren/B/F1LM/upgrades';
import deltas from '@/seeds/cars/M-S/M/McLaren/B/F1LM/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};