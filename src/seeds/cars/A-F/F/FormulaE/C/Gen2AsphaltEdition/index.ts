import car from '@/seeds/cars/A-F/F/FormulaE/C/Gen2AsphaltEdition/car.json';
import obtainableVia from '@/seeds/cars/A-F/F/FormulaE/C/Gen2AsphaltEdition/obtainableVia.json';
import stats from '@/seeds/cars/A-F/F/FormulaE/C/Gen2AsphaltEdition/stats';
import upgrades from '@/seeds/cars/A-F/F/FormulaE/C/Gen2AsphaltEdition/upgrades';
import deltas from '@/seeds/cars/A-F/F/FormulaE/C/Gen2AsphaltEdition/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};