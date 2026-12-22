import {FeatureProps} from "@/designer/types";
import {Line, Rect} from "react-konva";
import React from "react";

type Props = {
  linkLight?: string;
  linkSpeedLight?: string;
  innerColor?: string;
};

export default function rj45(props: Props): (props: FeatureProps) => React.JSX.Element {
  const result = (featureProps: FeatureProps) => (
    <Rj45 {...props} {...featureProps}/>
  );
  result.displayName = 'rj45';
  return result;
}

function Rj45({linkLight = "#AAFF00", linkSpeedLight = "#FFBB00", innerColor = "#fcfcfc", backgroundColor}: Props & FeatureProps) {
  return (
    <>
      <Rect x={-7}
            y={-6}
            width={14}
            height={12}
            fill={backgroundColor}
            stroke="#000000"
            strokeWidth={0.1}
      />
      <Rect x={-6.5}
            y={-2}
            width={13}
            height={8}
            fill={innerColor}
      />
      <Rect x={-4}
            y={3}
            width={8}
            height={3}
            fill="#bbbbbb"
      />
      <Line points={[
        -3, 3,
        -3, 6
            ]}
            stroke="#666666"
            strokeWidth={0.5}
      />
      <Line points={[
        -2, 3,
        -2, 6
            ]}
            stroke="#666666"
            strokeWidth={0.5}
      />
      <Line points={[
        -1, 3,
        -1, 6
            ]}
            stroke="#666666"
            strokeWidth={0.5}
      />
      <Line points={[
        0, 3,
        0, 6
            ]}
            stroke="#666666"
            strokeWidth={0.5}
      />
      <Line points={[
        1, 3,
        1, 6
            ]}
            stroke="#666666"
            strokeWidth={0.5}
      />
      <Line points={[
        2, 3,
        2, 6
            ]}
            stroke="#666666"
            strokeWidth={0.5}
      />
      <Line points={[
        3, 3,
        3, 6
            ]}
            stroke="#666666"
            strokeWidth={0.5}
      />
      <Rect x={-4}
            y={-3}
            width={8}
            height={1}
            fill={innerColor}
      />
      <Rect x={-2}
            y={-5}
            width={4}
            height={2}
            fill={innerColor}
      />
      {linkLight && (
        <Rect x={-6.5}
              y={-5}
              width={4}
              height={1.5}
              fill={linkLight}
        />
      )}
      {linkSpeedLight && (
        <Rect x={2.5}
              y={-5}
              width={4}
              height={1.5}
              fill={linkSpeedLight}
        />
      )}
    </>
  );
}
