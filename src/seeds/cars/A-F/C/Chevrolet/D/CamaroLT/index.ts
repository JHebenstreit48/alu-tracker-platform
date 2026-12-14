import car from '@/seeds/cars/C/Chevrolet/D/CamaroLT/car.json';
import obtainableVia from '@/seeds/cars/C/Chevrolet/D/CamaroLT/obtainableVia.json';
import stats from '@/seeds/cars/C/Chevrolet/D/CamaroLT/stats';
import upgrades from '@/seeds/cars/C/Chevrolet/D/CamaroLT/upgrades';
import deltas from '@/seeds/cars/C/Chevrolet/D/CamaroLT/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};
