import React, {useEffect, useState} from "react";
import {Group, Line, Rect, Text} from "react-konva";
import {
  Building, Device,
  getBounds,
  hasDimensions,
  Identifier,
  idMatches,
  Room,
} from "@/designer/types";
import RackDiagram from "@/designer/views/rack-diagram";
import {useSelection} from "@/designer/selection-context";
import {useViewScope} from "@/designer/view-scope-context";
import {useUnitPreference} from "@/designer/unit-prefs-context";
import {mmToFriendlyUnits} from "@/designer/dimension";
import DeviceDiagram from "@/designer/views/device-diagram";
import {pressHandlers} from "@/designer/views/press-handlers";
import {useInventory} from "@/designer/inventory-context";
import {Rack} from "@/designer/types/rack";

type Props = {
  building?: Building;
  room: Room;
}

function DimensionArrows({room}: { room: Room }) {
  const {scale} = useViewScope();
  const {useImperial} = useUnitPreference();
  const {minX, maxX, minY, maxY, width, length} = getBounds(room);
  const wallThickness = room.wallThickness;
  const widthLineSegmentLength = width * 0.4;
  const lengthLineSegmentLength = length * 0.4;
  const offset = 12 * 25.4; // 12 inches in mm
  const arrowHeadOffset = 6 / scale;
  const strokeWidth = 3 / scale;
  const halfStroke = strokeWidth / 2;
  const arrowColor = "#FF0000";
  const fontSize = 14 / scale;
  const labelGapStartX = minX + halfStroke + widthLineSegmentLength;
  const labelGapEndX = maxX - wallThickness - halfStroke - widthLineSegmentLength;
  const labelGapStartY = minY + halfStroke + lengthLineSegmentLength;
  const labelGapEndY = maxY - wallThickness - halfStroke - lengthLineSegmentLength;
  const labelGapXWidth = labelGapEndX - labelGapStartX;
  const labelGapYLength = labelGapEndY - labelGapStartY;
  return (
    <Group listening={false}>
      {/* horizontal arrow */}
      <Line points={[
        minX + halfStroke, minY + offset,
        labelGapStartX, minY + offset,
      ]} strokeWidth={strokeWidth} stroke={arrowColor}/>
      <Line points={[
        maxX - wallThickness - halfStroke, minY + offset,
        labelGapEndX, minY + offset
      ]} strokeWidth={strokeWidth} stroke={arrowColor}/>
      <Line points={[
        minX + halfStroke + arrowHeadOffset, minY + offset - arrowHeadOffset,
        minX + halfStroke, minY + offset,
        minX + halfStroke + arrowHeadOffset, minY + offset + arrowHeadOffset
      ]} strokeWidth={strokeWidth} stroke={arrowColor} lineJoin={"round"}/>
      <Line points={[
        maxX - wallThickness - halfStroke - arrowHeadOffset, minY + offset - arrowHeadOffset,
        maxX - wallThickness - halfStroke, minY + offset,
        maxX - wallThickness - halfStroke - arrowHeadOffset, minY + offset + arrowHeadOffset
      ]} strokeWidth={strokeWidth} stroke={arrowColor} lineJoin={"round"}/>
      <Text x={minX + halfStroke + widthLineSegmentLength}
            y={minY + offset - fontSize / 2}
            width={labelGapXWidth}
            fill={arrowColor}
            fontSize={fontSize}
            text={mmToFriendlyUnits(width, useImperial)}
            align="center"
      />

      {/* vertical arrow */}
      <Line points={[
        minX + offset, minY + halfStroke,
        minX + offset, labelGapStartY,
      ]} strokeWidth={strokeWidth} stroke={arrowColor}/>
      <Line points={[
        minX + offset, labelGapEndY,
        minX + offset, maxY - wallThickness - halfStroke,
      ]} strokeWidth={strokeWidth} stroke={arrowColor}/>
      <Line points={[
        minX + offset - arrowHeadOffset, minY + halfStroke + arrowHeadOffset,
        minX + offset, minY + halfStroke,
        minX + offset + arrowHeadOffset, minY + halfStroke + arrowHeadOffset,
      ]} strokeWidth={strokeWidth} stroke={arrowColor} lineJoin={"round"}/>
      <Line points={[
        minX + offset - arrowHeadOffset, maxY - wallThickness - halfStroke - arrowHeadOffset,
        minX + offset, maxY - wallThickness - halfStroke,
        minX + offset + arrowHeadOffset, maxY - wallThickness - halfStroke - arrowHeadOffset,
      ]} strokeWidth={strokeWidth} stroke={arrowColor} lineJoin={"round"}/>
      <Text x={minX + offset + fontSize / 2}
            y={minY + halfStroke + lengthLineSegmentLength}
            width={labelGapYLength}
            fill={arrowColor}
            fontSize={fontSize}
            text={mmToFriendlyUnits(length, useImperial)}
            align="center"
            rotation={90}
      />


    </Group>
  );
}

// A component defined inside RoomDiagram would be a new one on every render, and get new shapes. Konva only recognizes
// a double click if both clicks are on the same shape.
function ItemDiagram({itemId}: { itemId: Identifier }) {
  const {inventory} = useInventory();
  const item = inventory.getItem(itemId);
  if (!item) {
    return null
  }
  switch (itemId.type) {
    case "device":
      return <DeviceDiagram device={item as Device}/>;
    case "rack":
      return <RackDiagram rack={item as Rack}/>;
    default:
      console.warn("Unsupported item type for diagram:", itemId.type);
      return null;
  }
}

export default function RoomDiagram({room, building}: Props) {
  const {selection, setSelection, hover, setHover, unsetHover, renderOrder} = useSelection();
  const defaultWallColor = room.wallColor || "#555555";
  const [wallColor, setWallColor] = useState(defaultWallColor);
  const {breadCrumbs, pushViewScope} = useViewScope();

  function onClick() {
    if (idMatches(room.id, selection)) {
      setSelection(undefined);
    } else {
      setSelection(room.id);
    }
  }

  function onDoubleClick() {
    if (breadCrumbs[breadCrumbs.length - 1] !== room.id) {
      pushViewScope(room.id);
    }
    setSelection(room.id);
  }

  const hoverColor = "#0000ff";
  const selectedColor = "#00ff00"

  useEffect(() => {
    setWallColor(idMatches(selection, room.id) ? selectedColor : idMatches(hover, room.id) ? hoverColor : defaultWallColor);
  }, [selection, hover, room.id])

  const wallThickness = building?.wallThickness || room.wallThickness || 100;
  const offset = wallThickness / 2;
  const {width: roomWidth, length: roomLength, minX, minY} = getBounds(room);

  // Not a component, for the same reason.
  function drawWalls() {
    const xOffset = room.position.x - offset;
    const yOffset = room.position.y - offset;
    if (hasDimensions(room.geometry)) {
      return (
        <Rect x={xOffset}
              y={yOffset}
              width={roomWidth}
              height={roomLength}
              fill={"#ffffff"}
              strokeWidth={room.wallThickness}
              stroke={wallColor}
              {...pressHandlers(onClick, onDoubleClick)}
              onMouseEnter={() => setHover(room.id)}
              onMouseLeave={() => unsetHover(room.id)}
        />
      );
    } else {
      return (
        <Line points={room.geometry.points.flatMap(point => [xOffset + point.x, yOffset + point.y])}
              strokeWidth={room.wallThickness}
              stroke={wallColor}
              fill={"#ffffff"}
              closed
              {...pressHandlers(onClick, onDoubleClick)}
              onMouseEnter={() => setHover(room.id)}
              onMouseLeave={() => unsetHover(room.id)}
        />
      );
    }
  }

  const itemPositions = room.items.slice().sort((a, b) => renderOrder(a.itemId, b.itemId));
  return (
    <>
      {drawWalls()}
      <Text x={minX}
            y={minY}
            text={room.label}
            fontSize={240}
            stroke={"#000000"}
            align={"center"}
            width={roomWidth - offset * 2}
            height={roomLength - offset * 2}
            verticalAlign="middle"
            {...pressHandlers(onClick, onDoubleClick)}
            onMouseEnter={() => setHover(room.id)}
            onMouseLeave={() => unsetHover(room.id)}
      />
      {idMatches(hover, room.id) && <DimensionArrows room={room}/>}
      <Group x={(room.position?.x || 0) + room.wallThickness} y={(room.position?.y || 0) + wallThickness}>
        {itemPositions.map((itemPosition) => {
          return (
            <Group key={itemPosition.itemId.id}
                   x={(itemPosition.position.x || 0) + wallThickness}
                   y={(itemPosition.position.y || 0) + wallThickness}>
              <ItemDiagram itemId={itemPosition.itemId}/>
            </Group>
          );
        })}
      </Group>
    </>
  );

}
