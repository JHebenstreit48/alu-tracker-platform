import car from '@/seeds/cars/M-S/M/McMurtry/A/Speirling/car.json';
import obtainableVia from '@/seeds/cars/M-S/M/McMurtry/A/Speirling/obtainableVia.json';
import stats from '@/seeds/cars/M-S/M/McMurtry/A/Speirling/stats';
import upgrades from '@/seeds/cars/M-S/M/McMurtry/A/Speirling/upgrades';
import deltas from '@/seeds/cars/M-S/M/McMurtry/A/Speirling/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
