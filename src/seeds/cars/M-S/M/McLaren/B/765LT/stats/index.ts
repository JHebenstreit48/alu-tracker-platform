import stock from '@/seeds/cars/M-S/M/McLaren/B/765LT/stats/stock.json';
import stages from '@/seeds/cars/M-S/M/McLaren/B/765LT/stats/stages';
import maxStar from '@/seeds/cars/M-S/M/McLaren/B/765LT/stats/maxStar.json';
import gold from '@/seeds/cars/M-S/M/McLaren/B/765LT/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };
