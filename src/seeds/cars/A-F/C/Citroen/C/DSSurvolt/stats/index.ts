import stock from '@/seeds/cars/A-F/C/Citroen/C/DSSurvolt/stats/stock.json';
import stages from '@/seeds/cars/A-F/C/Citroen/C/DSSurvolt/stats/stages';
import maxStar from '@/seeds/cars/A-F/C/Citroen/C/DSSurvolt/stats/maxStar.json';
import gold from '@/seeds/cars/A-F/C/Citroen/C/DSSurvolt/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };
