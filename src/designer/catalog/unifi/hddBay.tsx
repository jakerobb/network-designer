import {Circle, Rect} from "react-konva";

export default function HddBay() {
  return (
    <>
      <Rect x={-53.25}
            y={-14}
            width={106.5}
            height={28}
            stroke="#555555"
            strokeWidth={1}
      />
      <Rect x={-52.25}
            y={-13}
            width={104.5}
            height={26}
            stroke="#999999"
            strokeWidth={1}
      />
      <Circle x={42}
              y={0}
              radius={1}
              fill="#ffffff"
      />
    </>
  );
}
