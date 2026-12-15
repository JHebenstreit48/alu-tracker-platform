import car from '@/seeds/cars/M-S/M/McLaren/A/SennaGTR/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/McLaren/A/SennaGTR/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/McLaren/A/SennaGTR/stats';
import upgrades from '@/seeds/cars/M-S/M/McLaren/A/SennaGTR/upgrades';
import deltas from '@/seeds/cars/M-S/M/McLaren/A/SennaGTR/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
