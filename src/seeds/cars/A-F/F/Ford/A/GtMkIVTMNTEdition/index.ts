import car from '@/seeds/cars/A-F/F/Ford/A/GtMkIVTMNTEdition/car.json';
import obtainableVia from '@/seeds/cars/A-F/F/Ford/A/GtMkIVTMNTEdition/obtainableVia.json';
import stats from '@/seeds/cars/A-F/F/Ford/A/GtMkIVTMNTEdition/stats';
import upgrades from '@/seeds/cars/A-F/F/Ford/A/GtMkIVTMNTEdition/upgrades';
import deltas from '@/seeds/cars/A-F/F/Ford/A/GtMkIVTMNTEdition/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
