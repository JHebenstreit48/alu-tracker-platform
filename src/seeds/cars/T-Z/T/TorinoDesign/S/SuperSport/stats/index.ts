import stock from '@/seeds/cars/T-Z/T/TorinoDesign/S/SuperSport//stats/stock.json';
import stages from '@/seeds/cars/T-Z/T/TorinoDesign/S/SuperSport//stats/stages';
import maxStar from '@/seeds/cars/T-Z/T/TorinoDesign/S/SuperSport//stats/maxStar.json';
import gold from '@/seeds/cars/T-Z/T/TorinoDesign/S/SuperSport//stats/gold.json';

export default { ...stock, ...stages, maxStar, ...gold };