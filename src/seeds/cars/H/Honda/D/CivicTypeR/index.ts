import car from '@/seeds/cars/H/Honda/D/CivicTypeR/car.json';
import obtainableVia from '@/seeds/cars/H/Honda/D/CivicTypeR/obtainableVia.json';
import stats from '@/seeds/cars/H/Honda/D/CivicTypeR/stats';
import upgrades from '@/seeds/cars/H/Honda/D/CivicTypeR/upgrades';
import deltas from '@/seeds/cars/H/Honda/D/CivicTypeR/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};