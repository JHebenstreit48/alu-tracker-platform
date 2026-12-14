import car from '@/seeds/cars/A-F/C/Citroen/A/GTByCitroen/car.json';
import obtainableVia from '@/seeds/cars/A-F/C/Citroen/A/GTByCitroen/obtainableVia.json';
import stats from '@/seeds/cars/A-F/C/Citroen/A/GTByCitroen/stats';
import upgrades from '@/seeds/cars/A-F/C/Citroen/A/GTByCitroen/upgrades';
import deltas from '@/seeds/cars/A-F/C/Citroen/A/GTByCitroen/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
