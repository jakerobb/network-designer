import {Arc, Line, Rect} from "react-konva";
import {Color, FeatureProps} from "@/designer/types";
import React from "react";

type Props = {
  cordSize?: number;
  cordAnchorX?: number;
  cordAnchorY?: number;
  grommetColor?: Color;
  cordColor?: Color;
}

export default function fixedPowerCord(props: Props): (props: FeatureProps) => React.JSX.Element {
  const result = () => (
    <FixedPowerCord {...props} />
  )
  result.displayName = 'fixedPowerCord';
  return result;
}

function FixedPowerCord({cordSize = 8, cordAnchorX = -20, cordAnchorY = 30, grommetColor = "#444444", cordColor = "#000000"}: Props) {
  const width = cordSize * 2.5;
  const height = cordSize * 3;
  const radius = width / 2;
  const rectHeight = height - width;
  const halfRectHeight = rectHeight / 2;
  const cordMidpointX = Math.min(15, Math.abs(cordAnchorX) / 5) * Math.sign(cordAnchorX);
  const cordMidpointY = cordAnchorY / 2;
  return (
    <>
      <Arc
        x={0}
        y={-halfRectHeight}
        innerRadius={0}
        outerRadius={radius}
        angle={180}
        rotation={180}
        fill={grommetColor}
        stroke={grommetColor}
      />
      <Rect
        x={-radius}
        y={-halfRectHeight}
        width={width}
        height={rectHeight}
        fill={grommetColor}
        stroke={grommetColor}
      />
      <Arc
        x={0}
        y={halfRectHeight}
        innerRadius={0}
        outerRadius={radius}
        angle={180}
        fill={grommetColor}
        stroke={grommetColor}
      />
      <Line
        points={[
          0, 0,
          cordMidpointX, cordMidpointY,
          cordAnchorX, cordAnchorY
        ]}
        stroke={cordColor}
        strokeWidth={cordSize}
        lineCap="round"
        tension={0.6}
      />
    </>
  )
}
