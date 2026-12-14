import car from '@/seeds/cars/A-F/C/Citroen/C/DSSurvolt/car.json';
import obtainableVia from '@/seeds/cars/A-F/C/Citroen/C/DSSurvolt/obtainableVia.json';
import stats from '@/seeds/cars/A-F/C/Citroen/C/DSSurvolt/stats';
import upgrades from '@/seeds/cars/A-F/C/Citroen/C/DSSurvolt/upgrades';
import deltas from '@/seeds/cars/A-F/C/Citroen/C/DSSurvolt/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
