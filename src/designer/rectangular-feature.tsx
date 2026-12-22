import {Rect} from "react-konva";
import React from "react";
import {Color, FeatureProps} from "@/designer/types";

export type Rectangle = {
  width: number;
  height: number;
  fillColor: Color;
  strokeColor: Color;
  cornerRadius?: number;
}

export type RectangularFeatureProps = {
  rectangle?: Rectangle;
}

export function rectangularFeature(rectangle: Rectangle): (props: FeatureProps) => React.JSX.Element {

  const result = ({}: FeatureProps) => (
    <RectangularFeature
      rectangle={rectangle}
    />
  );
  result.displayName = 'rectangularFeature'
  return result;
}

export default function RectangularFeature({rectangle}: RectangularFeatureProps) {
  if (!rectangle) {
    console.log("missing rectangle");
    return null;
  }
  return (
    <Rect
      x={-rectangle.width / 2}
      y={-rectangle.height / 2}
      width={rectangle.width}
      height={rectangle.height}
      fill={rectangle.fillColor}
      stroke={rectangle.strokeColor}
      strokeWidth={1}
      cornerRadius={rectangle.cornerRadius}
    />
  )
}
