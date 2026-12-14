import car from '@/seeds/cars/A-F/F/Ford/A/GTFrankieEdition/car.json';
import obtainableVia from '@/seeds/cars/A-F/F/Ford/A/GTFrankieEdition/obtainableVia.json';
import stats from '@/seeds/cars/A-F/F/Ford/A/GTFrankieEdition/stats';
import upgrades from '@/seeds/cars/A-F/F/Ford/A/GTFrankieEdition/upgrades';
import deltas from '@/seeds/cars/A-F/F/Ford/A/GTFrankieEdition/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
