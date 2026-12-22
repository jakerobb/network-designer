import React from "react";
import {Building, Floor, idMatches} from "@/designer/types";
import RoomDiagram from "@/designer/views/room-diagram";
import {Group} from "react-konva";
import {useSelection} from "@/designer/selection-context";

type Props = {
  building?: Building;
  floor: Floor;
}

export default function FloorDiagram({floor, building}: Props) {
  const {selection, hover} = useSelection();

  const rooms = (floor.rooms || []).slice()
    .sort((a, b) => {
      const aPriority = idMatches(a.id, selection) ? 2 : (idMatches(a.id, hover) ?  1 : 0);
      const bPriority = idMatches(b.id, selection) ? 2 : (idMatches(b.id, hover) ?  1 : 0);
      return aPriority - bPriority; // unselected first, then hovered, then selected last (last gets rendered on top)
    });

  return <>
    <Group x={floor.position?.x || 0} y={floor.position?.y || 0}>
      <>
        {
          rooms.map((room) => <RoomDiagram key={room.id.id} room={room} building={building}/>)
        }
      </>
    </Group>
  </>;
}
