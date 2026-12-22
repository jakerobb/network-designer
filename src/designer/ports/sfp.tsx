import {FeatureProps} from "@/designer/types";
import {Line, Rect} from "react-konva";
import React from "react";

type Props = {
  linkLight?: string;
  linkSpeedLight?: string;
  innerColor?: string;
};

export default function sfp(props: Props): (props: FeatureProps) => React.JSX.Element {
  const result = (featureProps: FeatureProps) => (
    <Sfp {...props} {...featureProps}/>
  );
  result.displayName = 'sfp';
  return result;
}

function Sfp({linkLight = "#6699ff", innerColor = "#777777"}: Props & FeatureProps) {
  return (
    <>
      <Rect x={-6.5}
            y={-4}
            width={13}
            height={10}
            fill={innerColor}
      />
      {linkLight && (
        <Line
          points={[
            3.75, -5.75,  // point A (top)
            3, -7.25,  // point B (bottom-left)
            4.5, -7.25  // point C (bottom-right)
          ]}
          closed
          fill={linkLight}
        />
      )}
    </>
  );
}
