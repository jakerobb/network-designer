import React from "react";
import {Group, Rect} from "react-konva";
import {Device} from "@/designer/types";
import HoverHighlight from "@/designer/views/hover-highlight";

type DeviceDiagramProps = {
  device: Device;
  face?: "front" | "back";
  detail?: boolean
}

export default function DeviceDiagram({device, face = "front", detail = false}: DeviceDiagramProps) {
  const definition = device.definition;

  if (!detail) {
    const height = definition.dimensions.length;
    return (
      <>
        <Rect x={0}
              y={0}
              width={definition.rackMount ? 442 : definition.dimensions?.width}
              height={height}
              fill={definition.color}
              stroke={definition.borderColor}
              strokeWidth={1}
              cornerRadius={definition.cornerRadius}
        />
        <HoverHighlight
          x={0}
          y={0}
          width={definition.rackMount ? 442 : definition.dimensions?.width}
          height={height}
          itemId={device.id}
        />
      </>
    )
  }

  let height = definition.dimensions.length;
  if (definition.rackMount && definition.rackUnits) {
    height = definition.rackUnits * 44;
  }

  const ports = (definition.ports || []).filter(port => port.position.face === face);
  const features = (definition.features || []).filter(feature => feature.position.face === face);
  return (
    <>
      <Rect x={0}
            y={0}
            width={442}
            height={height}
            fill={definition.color}
            stroke={definition.borderColor}
            strokeWidth={1}
            cornerRadius={definition.cornerRadius}/>
      {
        ports.map((port, index) => (
            <Group key={index} x={port.position.x} y={port.position.y} rotation={port.position.rotation}>
              {port.drawComponent({
                backgroundColor: definition.color
              })}
            </Group>
          )
        )
      }
      {
        features.map((feature, index) => {
          return (
            <Group key={index} x={feature.position.x} y={feature.position.y} rotation={feature.position.rotation}>
              {feature.drawComponent({
                backgroundColor: definition.color
              })}
            </Group>
          );
        })
      }
      <HoverHighlight
        x={0}
        y={0}
        width={442}
        height={height}
        itemId={device.id}
      />
    </>
  );
}
