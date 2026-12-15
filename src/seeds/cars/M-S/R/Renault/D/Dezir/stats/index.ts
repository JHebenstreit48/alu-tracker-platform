import stock from '@/seeds/cars/M-S/R/Renault/D/dezir/stats/stock.json';
import stages from '@/seeds/cars/M-S/R/Renault/D/dezir/stats/stages';
import maxStar from '@/seeds/cars/M-S/R/Renault/D/dezir/stats/maxStar.json';
import gold from '@/seeds/cars/M-S/R/Renault/D/dezir/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };
