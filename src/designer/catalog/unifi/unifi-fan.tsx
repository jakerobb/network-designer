import {FeatureProps} from "@/designer/types";
import React from "react";
import {Arc} from "react-konva";

type Props = {
  size?: number;
  slots?: number;
}

export default function unifiFan(props: Props): (props: FeatureProps) => React.JSX.Element {
  const result = (featureProps: FeatureProps) => (
    <UnifiFan {...props} {...featureProps}/>
  );
  result.displayName = 'unifiFan' + props.size || 40;
  return result;
}

function UnifiFan({size = 40, slots = Math.ceil(size / 40)}: Props & FeatureProps) {
  const offsetPx = 0.5;
  const offsetPxComponent = offsetPx / Math.sqrt(2);
  return Array.from({length: slots!}).map((_, i) => {
    const radius = (size! / 2 - 2) - (12 * i);
    const innerRadius = radius - 7;
    return <React.Fragment key={i}>
      <Arc x={offsetPxComponent}
           y={-offsetPxComponent}
           innerRadius={innerRadius}
           outerRadius={radius}
           angle={114}
           rotation={-87}
           fill="#000000"
      />
      {/* bottom */}
      <Arc x={0}
           y={offsetPx}
           innerRadius={innerRadius}
           outerRadius={radius}
           angle={114}
           rotation={33}
           fill="#000000"
      />
      {/* left */}
      <Arc x={-offsetPxComponent}
           y={-offsetPxComponent}
           innerRadius={innerRadius}
           outerRadius={radius}
           angle={113}
           rotation={153}
           fill="#000000"
      />
    </React.Fragment>;
  });
}
