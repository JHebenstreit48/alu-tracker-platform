import stock from '@/seeds/cars/A-F/F/FormulaE/C/Gen2AsphaltEdition/stats/stock.json';
import stages from '@/seeds/cars/A-F/F/FormulaE/C/Gen2AsphaltEdition/stats/stages';
import maxStar from '@/seeds/cars/A-F/F/FormulaE/C/Gen2AsphaltEdition/stats/maxStar.json';
import gold from '@/seeds/cars/A-F/F/FormulaE/C/Gen2AsphaltEdition/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };