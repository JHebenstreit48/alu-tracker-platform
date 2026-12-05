import stock from '@/seeds/cars/F/Ford/A/GtMkIVTMNTEdition/stats/stock.json';
import stages from '@/seeds/cars/F/Ford/A/GtMkIVTMNTEdition/stats/stages';
import maxStar from '@/seeds/cars/F/Ford/A/GtMkIVTMNTEdition/stats/maxStar.json';
import gold from '@/seeds/cars/F/Ford/A/GtMkIVTMNTEdition/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };
