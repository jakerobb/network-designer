import React from "react";
import {Line} from "react-konva";
import {FeatureProps} from "@/designer/types";

export default function Grille({}: FeatureProps) {
  return (
    <React.Fragment>
      {[0, 10, 20, 30, 40, 50, 60].map((i) => (
        <Line key={i}
              points={[
                0, i,
                270, i
              ]}
              stroke="#000000"
              strokeWidth={4}
        />
      ))}
    </React.Fragment>
  );
}
