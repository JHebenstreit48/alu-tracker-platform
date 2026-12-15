import stock from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS2023/stats/stock.json';
import stages from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS2023/stats/stages';
import maxStar from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS2023/stats/maxStar.json';
import gold from '@/seeds/cars/M-S/P/Porsche/B/911GT3RS2023/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };
