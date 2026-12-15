import stock from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS/stats/stock.json';
import stages from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS/stats/stages';
import maxStar from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS/stats/maxStar.json';
import gold from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };
