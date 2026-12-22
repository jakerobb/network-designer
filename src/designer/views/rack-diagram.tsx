import React from "react";
import {Group, Rect, Text} from "react-konva";
import {Face, rackUnitHeight} from "@/designer/types";
import {Rack} from "@/designer/types/rack";
import {useInventory} from "@/designer/inventory-context";
import { useSelection } from "@/designer/selection-context";
import DeviceDiagram from "./device-diagram";
import HoverHighlight from "@/designer/views/hover-highlight";
import {useViewScope} from "@/designer/view-scope-context";

type RackProps = {
  rack: Rack;
  detail?: boolean;
  face?: Face;
}

// todo: support mounting things back-facing on the back rail (e.g. a PDU) -- such that the rear view of the rack renders the front view of the device

export default function RackDiagram({rack, detail = false, face = "front"}: RackProps) {

  if (rack.rackUnits < rack.devices.length) {
    return (
      <p>Too many devices.</p>
    )
  }

  if (!detail) {
    return (
      <>
        <RackTop rack={rack} />
        <HoverHighlight x={0} y={0} width={rack.geometry.dimensions!.width} height={rack.geometry.dimensions!.length} itemId={rack.id}/>
      </>
    )
  }

  return (
    <>
      <Group x={0} y={0}>
        <RackView rack={rack} face={face}/>
      </Group>
    </>
  );
}

function RackTop({rack}: { rack: Rack }) {
  const dimensions = rack.geometry.dimensions!;
  return (
    <>
      <Rect fill={rack.bodyColor} x={0} y={0} width={dimensions.width} height={dimensions.length}/>
      <Text x={0}
            y={0}
            text={rack.label || "Rack"}
            fontSize={120}
            fill={"#000000"}
            align="center"
            verticalAlign="middle"
            width={dimensions.width}
            height={dimensions.length}
      />
    </>
  );
}

function RackView({rack, face}: { rack: Rack, face: Face }) {
  const {inventory} = useInventory();
  const { renderOrder } = useSelection();
  const rackLeftOffset = rack.geometry.dimensions!.width / 2 - 221;
  const rackTopOffset = rack.topHeight;
  const rackCenterX = rack.geometry.dimensions!.width / 2;

  const devicePositions = rack.devices.slice().sort((a, b) => renderOrder(a.deviceId, b.deviceId));
  return (
    <>
      <Group listening={false}>
        <Rect fill={rack.bodyColor}
              x={0}
              y={0}
              width={rack.sideWidth}
              height={rack.rackUnits * rackUnitHeight + rack.topHeight + rack.bottomHeight}/>
        <Rect fill={rack.bodyColor}
              x={rack.geometry.dimensions!.width - rack.sideWidth}
              y={0}
              width={rack.sideWidth}
              height={rack.rackUnits * rackUnitHeight + rack.topHeight + rack.bottomHeight}/>
        <Rect fill={rack.bodyColor} x={0} y={0} width={rack.geometry.dimensions!.width} height={rack.topHeight}/>
        <Rect fill={rack.bodyColor}
              x={0}
              y={rack.topHeight + rackUnitHeight * rack.rackUnits}
              width={rack.geometry.dimensions!.width}
              height={rack.topHeight}/>
        <Group x={rackCenterX} y={rackTopOffset}>
          <RackRail rack={rack} xOffset={-221}/>
          <RackRail rack={rack} xOffset={221}/>
        </Group>
      </Group>
      <Group x={rackLeftOffset} y={rackTopOffset}>
        {devicePositions.map((devicePosition) => {
          if (!devicePosition) {
            return null;
          }

          const device = rack.getDevice(devicePosition, inventory);
          if (!device) {
            console.log(`device not found for rack unit ${devicePosition.rackUnit}`)
            return null;
          }
          const verticalOffset = (rack.rackUnits - (devicePosition.rackUnit)) * 44;
          let height;
          if (device.definition.dimensions.height) {
            height = device.definition.dimensions.height;
          } else if (device.definition.rackMount && device.definition.rackUnits) {
            height = rackUnitHeight * (device.definition.rackUnits);
          } else {
            console.warn("Device in rack missing dimensions (need either definition.dimensions.height or definition.rackUnits)", device);
            height = 1000; // ridiculous fallback to draw attention to the problem -- hopefully no real device is 1m tall!
          }
          return (
            <Group key={devicePosition.deviceId.id} x={0} y={verticalOffset} height={height}>
              <DeviceDiagram device={device} face={face} detail />
            </Group>
          );
        })}
      </Group>

    </>
  );
}

function RackRail({rack, xOffset}: { rack: Rack, xOffset: number }) {
  const mountingHoleSize = 10;
  const mountingHoleSpacing = 13;
  const mountingHoleVerticalOffset = 5;
  let mountingHoleXOffset = 6;
  let textXOffset = 15;
  const textWidth = 10;
  if (xOffset < 0) {
    // we're doing the left rail
    xOffset -= rack.railWidth;
    mountingHoleXOffset = rack.railWidth - mountingHoleXOffset - mountingHoleSize;
    textXOffset = rack.railWidth - textXOffset - textWidth;
  }

  const railHeight = rack.rackUnits * rackUnitHeight;

  return (
    <Group x={xOffset}>
      <Rect x={0}
            y={0}
            width={rack.railWidth}
            height={railHeight}
            fill={rack.railColor}
      />
      {
        Array.from({length: rack.rackUnits}).map((_, i) => (
          <Group key={i} y={i * rackUnitHeight}>
            <Rect x={mountingHoleXOffset}
                  y={mountingHoleVerticalOffset}
                  width={mountingHoleSize}
                  height={mountingHoleSize}
                  fill="#ffffff"
            />
            <Rect x={mountingHoleXOffset}
                  y={mountingHoleVerticalOffset + mountingHoleSpacing}
                  width={mountingHoleSize}
                  height={mountingHoleSize}
                  fill="#ffffff"
            />
            <Rect x={mountingHoleXOffset}
                  y={mountingHoleVerticalOffset + mountingHoleSpacing * 2}
                  width={mountingHoleSize}
                  height={mountingHoleSize}
                  fill="#ffffff"
            />
            <Text x={textXOffset}
                  y={mountingHoleVerticalOffset + mountingHoleSpacing + 2}
                  fontSize={6}
                  text={"" + (rack.rackUnits - i)}
                  fill={rack.textColor}
                  align="center"
                  width={textWidth}
            />
          </Group>
        ))
      }
    </Group>
  );
}
