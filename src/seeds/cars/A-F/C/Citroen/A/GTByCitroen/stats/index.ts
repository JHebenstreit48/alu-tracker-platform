import stock from '@/seeds/cars/A-F/C/Citroen/A/GTByCitroen/stats/stock.json';
import stages from '@/seeds/cars/A-F/C/Citroen/A/GTByCitroen/stats/stages';
import maxStar from '@/seeds/cars/A-F/C/Citroen/A/GTByCitroen/stats/maxStar.json';
import gold from '@/seeds/cars/A-F/C/Citroen/A/GTByCitroen/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };
