import { MapData } from '../types/map';
import { VILLAGE_MAP } from './maps/village';
import { DARK_FOREST_MAP } from './maps/darkForest';
import { PLAINS_MAP } from './maps/plains';
import { SWAMP_MAP } from './maps/swamp';
import { MOUNTAINS_MAP } from './maps/mountains';

export const ALL_MAPS: Record<string, MapData> = {
  village: VILLAGE_MAP,
  dark_forest: DARK_FOREST_MAP,
  plains: PLAINS_MAP,
  swamp: SWAMP_MAP,
  mountains: MOUNTAINS_MAP,
  // TODO: Додати boss maps та dungeon maps
};

export function getMapById(mapId: string): MapData | undefined {
  return ALL_MAPS[mapId];
}
