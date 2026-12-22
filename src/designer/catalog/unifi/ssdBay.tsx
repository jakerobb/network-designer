import {Rect} from "react-konva";

export default function SsdBay() {
  return (
    <>
      <Rect x={-40}
            y={-14}
            width={80}
            height={28}
            stroke="#777777"
            strokeWidth={0.5}
            cornerRadius={2}
      />
      <Rect x={-9}
            y={-14}
            width={18}
            height={1.5}
            fill="#777777"
            cornerRadius={2}
      />
    </>
  );
}
