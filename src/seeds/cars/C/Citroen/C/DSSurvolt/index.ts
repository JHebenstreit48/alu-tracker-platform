import car from '@/seeds/cars/C/Citroen/C/DSSurvolt/car.json';
import obtainableVia from '@/seeds/cars/C/Citroen/C/DSSurvolt/obtainableVia.json';
import stats from '@/seeds/cars/C/Citroen/C/DSSurvolt/stats';
import upgrades from '@/seeds/cars/C/Citroen/C/DSSurvolt/upgrades';
import deltas from '@/seeds/cars/C/Citroen/C/DSSurvolt/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
