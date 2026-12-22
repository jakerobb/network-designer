import React from "react";
import {Circle, Rect} from "react-konva";
import Trapezoid from "@/designer/shapes/trapezoid";

export default function Db9() {
  return (
    <React.Fragment>
      <Rect x={-15.5}
            y={-2.25}
            width={31}
            height={4.5}
            fill="#eeeeee"
            cornerRadius={4}
      />
      <Circle x={-12.5}
              y={0}
              radius={1.25}
              fill="#555555"
      />
      <Circle x={12.5}
              y={0}
              radius={1.25}
              fill="#555555"
      />
      <Trapezoid x={-12.5} y={-7} topWidth={25} bottomWidth={21} height={14} cornerRadius={4} color="#eeeeee"/>
      <Trapezoid x={-7.5} y={-3.5} topWidth={15} bottomWidth={13} height={7} cornerRadius={2} color="#888888"/>
    </React.Fragment>
  )
}
