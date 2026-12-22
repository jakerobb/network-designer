import {Line} from "react-konva";
import React from "react";
import {Color} from "@/designer/types";

type TrapezoidProps = {
  x: number;
  y: number;
  topWidth: number;
  bottomWidth: number;
  height: number;
  cornerRadius: number;
  color: Color;
}

export default function Trapezoid({x, y, topWidth, bottomWidth, height, cornerRadius, color}: TrapezoidProps) {
  const strokeWidth = cornerRadius + 1;
  const bottomOffset = (topWidth - bottomWidth) / 2;
  const innerTopWidth = topWidth - 2 * cornerRadius;
  const topLeftX = x + cornerRadius;
  const topY = y + cornerRadius;
  const topRightX = topLeftX + innerTopWidth;
  const bottomLeftX = topLeftX + bottomOffset;
  const bottomY = y + height - cornerRadius;
  const bottomRightX = topRightX - bottomOffset;
  return (
    <Line
      points={[
        topLeftX, topY, // top-left
        topRightX, topY, // top-right
        bottomRightX, bottomY, // bottom-right
        bottomLeftX, bottomY  // bottom-left
      ]}
      closed={true}
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      lineJoin="round"
    />
  )
}
