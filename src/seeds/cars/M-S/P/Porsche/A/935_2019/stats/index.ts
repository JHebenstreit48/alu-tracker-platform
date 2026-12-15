import stock from '@/seeds/cars/M-S/P/Porsche/A/935_2019/stats/stock.json';
import stages from '@/seeds/cars/M-S/P/Porsche/A/935_2019/stats/stages';
import maxStar from '@/seeds/cars/M-S/P/Porsche/A/935_2019/stats/maxStar.json';
import gold from '@/seeds/cars/M-S/P/Porsche/A/935_2019/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };
