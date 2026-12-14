import stock from '@/seeds/cars/A-F/F/Ferrari/A/SF90XXStradale/stats/stock.json';
import stages from '@/seeds/cars/A-F/F/Ferrari/A/SF90XXStradale/stats/stages';
import maxStar from '@/seeds/cars/A-F/F/Ferrari/A/SF90XXStradale/stats/maxStar.json';
import gold from '@/seeds/cars/A-F/F/Ferrari/A/SF90XXStradale/stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };
