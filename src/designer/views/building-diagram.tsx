import React from "react";
import {
  Building,
  getBounds,
  hasDimensions,
} from "@/designer/types";
import {Group, Line, Rect} from "react-konva";
import {useSelection} from "@/designer/selection-context";
import RoomDiagram from "@/designer/views/room-diagram";
import {useFloor} from "@/designer/floor-context";
import {getShownFloor} from "@/designer/floors";

type Props = {
  building: Building;
}

export default function BuildingDiagram({building}: Props) {
  const {floorId} = useFloor();
  const floor = getShownFloor(building, floorId);
  const {renderOrder} = useSelection();
  const offset = building.wallThickness / 2;
  const {width: buildingWidth, length: buildingLength} = getBounds(building);
  const color = "#555555"

  function BuildingWalls({building}: Props) {
    if (hasDimensions(building.geometry)) {
      return (
        <Rect x={offset}
              y={offset}
              width={buildingWidth + offset}
              height={buildingLength + offset}
              strokeWidth={building.wallThickness}
              stroke={color}
              listening={false}
        />
      );
    } else {
      return (
        <Line points={building.geometry.points.flatMap(point => [point.x, point.y])}
              strokeWidth={building.wallThickness}
              stroke={color}
              closed
              listening={false}/>
      );
    }
  }

  if (!floor) {
    console.warn(`No floor found to render in building ${building.label}`);
    return null;
  }

  const rooms = (floor.rooms || []).slice().sort((a, b) => renderOrder(a.id, b.id));

  return (
    <Group x={offset}
           y={offset}
           width={buildingWidth + offset}
           height={buildingLength + offset}>
      <BuildingWalls building={building}/>
      <Group x={(building.position?.x || 0) + offset} y={(building.position?.y || 0) + offset}>
        <Group x={floor.position?.x || 0} y={floor.position?.y || 0}>
          {
            rooms.map((room) => <RoomDiagram key={room.id.id} room={room} building={building}/>)
          }
        </Group>
      </Group>
    </Group>
  );

}
