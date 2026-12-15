import car from '@/seeds/cars/M-S/R/Renault/D/trezor/car.json';
import obtainableVia from '@/seeds/cars/M-S/R/Renault/D/trezor/obtainableVia.json';
import stats from '@/seeds/cars/M-S/R/Renault/D/trezor/stats';
import upgrades from '@/seeds/cars/M-S/R/Renault/D/trezor/upgrades';
import deltas from '@/seeds/cars/M-S/R/Renault/D/trezor/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
