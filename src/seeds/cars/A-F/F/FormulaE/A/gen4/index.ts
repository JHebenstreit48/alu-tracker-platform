import car from '@/seeds/cars/A-F/F/FormulaE/A/gen4/car.json';
import obtainableVia from '@/seeds/cars/A-F/F/FormulaE/A/gen4/obtainableVia.json';
import stats from '@/seeds/cars/A-F/F/FormulaE/A/gen4/stats';
import upgrades from '@/seeds/cars/A-F/F/FormulaE/A/gen4/upgrades';
import deltas from '@/seeds/cars/A-F/F/FormulaE/A/gen4/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
