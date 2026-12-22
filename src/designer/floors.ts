import {Building, Floor, Identifier, idMatches} from "@/designer/types";
import {Rack} from "@/designer/types/rack";

/** The building's floors, from the top down. */
export function floorsFromTop(building: Building): Floor[] {
  return building.floors.toSorted((a, b) => b.level - a.level);
}

/** The floor of the building that has the given ID. Without one, it's the ground floor, or else the lowest one. */
export function getShownFloor(building: Building, floorId: Identifier | undefined): Floor | undefined {
  return building.floors.find(({id}) => idMatches(id, floorId))
    ?? building.floors.find(({level}) => level === 1)
    ?? floorsFromTop(building).at(-1);
}

/** The floor that a room, rack or device is on. */
export function findFloorOf(floors: Floor[], racks: Rack[], id: Identifier | undefined): Floor | undefined {
  const rack = racks.find(({devices}) => devices.some(({deviceId}) => idMatches(deviceId, id)));
  return floors.find(({rooms}) => rooms.some((room) =>
    idMatches(room.id, id) || room.items.some(({itemId}) => idMatches(itemId, id) || idMatches(itemId, rack?.id))
  ));
}
