import {Arc, Rect} from "react-konva";
import {Color, FeatureProps} from "@/designer/types";
import {JSX} from "react";

type Props = {
  color?: Color;
  slotColor?: Color;
}

export default function nema515R(props: Props): (featureProps: FeatureProps) => JSX.Element {
  const result = (featureProps: FeatureProps) => {
    return (
      <Nema515R {...props} {...featureProps} />
    );
  }
  result.displayName = "CustomizedNema515R"
  return result;
}

export function Nema515R({color = "#111111", slotColor = "#000000"}: Props & FeatureProps) {
  return (
    <>
      <Rect
        x={-14}
        y={-14}
        height={28}
        width={28}
        fill={color}
        stroke="#333333"
        strokeWidth={1}
      />
      <Rect x={-9}
            y={-9}
            height={9}
            width={3}
            fill={slotColor}
            strokeWidth={0}
      />
      <Rect x={6}
            y={-8}
            height={7}
            width={3}
            fill={slotColor}
            strokeWidth={0}
      />
      <Arc x={0}
           y={6}
           angle={180}
           rotation={180}
           innerRadius={0}
           outerRadius={2.5}
           fill={slotColor}
           stroke={slotColor}
           strokeWidth={1}
      />
      <Rect x={-3}
            y={6}
            height={4}
            width={6}
            fill={slotColor}
      />
    </>
  )
}
