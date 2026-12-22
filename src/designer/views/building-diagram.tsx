import React, {useEffect} from "react";
import {
  Building,
  Floor,
  getBounds,
  hasDimensions,
} from "@/designer/types";
import {Group, Line, Rect} from "react-konva";
import {useSelection} from "@/designer/selection-context";
import RoomDiagram from "@/designer/views/room-diagram";
import {useFloor} from "@/designer/floor-context";

type Props = {
  building: Building;
}

export default function BuildingDiagram({building}: Props) {
  const {floorId} = useFloor();
  const [floor, setFloor] = React.useState<Floor | undefined>(building.floors[0]);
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
        />
      );
    } else {
      return (
        <Line points={building.geometry.points.flatMap(point => [point.x, point.y])}
              strokeWidth={building.wallThickness}
              stroke={color}
              closed/>
      );
    }
  }

  useEffect(() => {
    if (floorId) {
      const floor = building.floors?.find(floor => floor.id === floorId);
      setFloor(floor);
      if (!floor) {
        console.warn(`Floor with ID ${floorId} not found in building ${building.label}`);
      }
    } else {
      console.warn(`Floor ID is not set`);
      return;
    }
  }, [floorId, building]);

  if (!floor) {
    console.warn(`No floor found to render in building ${building.label} (floorId: ${floorId})`);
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
            rooms.map((room, i) => <RoomDiagram key={i} room={room} building={building}/>)
          }
        </Group>
      </Group>
    </Group>
  );

}
