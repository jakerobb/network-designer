import {FeatureProps} from "@/designer/types";
import React from "react";
import {Arc} from "react-konva";

export default function Fan({backgroundColor}: FeatureProps) {
  const radius = 43.5;
  const radiusInterval = 6;
  const intervalWidth = 3;
  const centerX = radius;
  const centerY = radius;
  const spokes = 12;
  const spokeInterval = 360 / spokes;
  const spokeWidthDegrees = 5;
  return (
    <React.Fragment>
      {Array.from({length: radius / radiusInterval}).map((_, i) => (
        <Arc key={i}
             x={centerX}
             y={centerY}
             outerRadius={i * radiusInterval + intervalWidth}
             innerRadius={i * radiusInterval}
             angle={360}
             fill="#000000"
        />
      ))}
      {Array.from({length: spokes}).map((_, i) => (
        <Arc key={i}
             x={centerX}
             y={centerY}
             innerRadius={0}
             outerRadius={radius}
             angle={5}
             rotation={i * spokeInterval - spokeWidthDegrees / 2}
             fill={backgroundColor}
        />
      ))}
    </React.Fragment>
  )
}
