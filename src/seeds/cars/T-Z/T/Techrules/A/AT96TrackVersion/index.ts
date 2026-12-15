import car from '@/seeds/cars/T-Z/T/Techrules/A/AT96TrackVersion/car.json';
import obtainableVia from '@/seeds/cars/T-Z/T/Techrules/A/AT96TrackVersion/obtainableVia.json';
import stats from '@/seeds/cars/T-Z/T/Techrules/A/AT96TrackVersion/stats';
import upgrades from '@/seeds/cars/T-Z/T/Techrules/A/AT96TrackVersion/upgrades';
import deltas from '@/seeds/cars/T-Z/T/Techrules/A/AT96TrackVersion/deltas';

export default {...car, ...obtainableVia, ...stats, ...upgrades, ...deltas};