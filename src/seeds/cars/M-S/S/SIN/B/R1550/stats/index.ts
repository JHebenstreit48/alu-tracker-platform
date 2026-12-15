import stock from '@/seeds/cars/M-S/S/SIN/B/R1550/stats/stock.json';
import stages from '@/seeds/cars/M-S/S/SIN/B/R1550/stats/stages';
import maxStar from '@/seeds/cars/M-S/S/SIN/B/R1550/stats/maxStar.json';
import gold from '@/seeds/cars/M-S/S/SIN/B/R1550/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };