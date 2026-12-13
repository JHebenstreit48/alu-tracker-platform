import car from '@/seeds/cars/L/Lexus/C/LFANurburgringPackage/car.json';
import obtainableVia from '@/seeds/cars/L/Lexus/C/LFANurburgringPackage/obtainableVia.json';
import stats from '@/seeds/cars/L/Lexus/C/LFANurburgringPackage/stats';
import upgrades from '@/seeds/cars/L/Lexus/C/LFANurburgringPackage/upgrades';
import deltas from '@/seeds/cars/L/Lexus/C/LFANurburgringPackage/deltas';

export default { ...car, ...obtainableVia, ...stats, ...upgrades, ...deltas };