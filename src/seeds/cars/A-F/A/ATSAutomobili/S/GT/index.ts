import car from '@/seeds/cars/A-F/A/ATSAutomobili/S/GT/car.json';
import obtainableVia from '@/seeds/cars/A-F/A/ATSAutomobili/S/GT/obtainableVia.json';
import stats from '@/seeds/cars/A-F/A/ATSAutomobili/S/GT/stats';
import upgrades from '@/seeds/cars/A-F/A/ATSAutomobili/S/GT/upgrades';
import deltas from '@/seeds/cars/A-F/A/ATSAutomobili/S/GT/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
