import {FeatureProps} from "@/designer/types";
import {Rect} from "react-konva";
import Trapezoid from "@/designer/shapes/trapezoid";

export default function UsbB(props: FeatureProps) {
  return (
    <UsbBImpl {...props} />
  );
}
export function UsbBImpl({}: FeatureProps) {
  return (
    <>
      <Rect x={-5}
            y={-5}
            width={10}
            height={10}
            fill="#ffffff"
            stroke="#333333"
            strokeWidth={0.3}
      />
      <Trapezoid x={-1.5}
                 y={-3}
                 topWidth={3}
                 bottomWidth={6}
                 height={1}
                 cornerRadius={0}
                 color="#bbbbbb"
      />
      <Rect x={-3.5}
            y={-2}
            width={7}
            height={5.25}
            fill="#bbbbbb"
      />
      <Rect x={-2.25}
            y={-1.75}
            width={4.5}
            height={3.5}
            fill="#ffffff"
      />
    </>
  );
}
