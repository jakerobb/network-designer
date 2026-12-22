import {Circle, Group, Line, Rect} from "react-konva";
import {Color, FeatureProps} from "@/designer/types";
import C14Inlet from "@/designer/ports/c14-inlet";

export default function Crps({backgroundColor}: FeatureProps) {
  return (
    <>
      <Rect
        x={-36.75}
        y={-20}
        width={73.5}
        height={40}
        strokeWidth={1}
        stroke="#555555"
      />
      <Group x={-15} y={0}>
        <Fan backgroundColor={backgroundColor}/>
        <ReleaseHandle/>
      </Group>
      <Group x={19} y={-5} rotation={270}>
        <C14Inlet />
        <LockingTab />
      </Group>
      <Group x={19} y={15}>
        <StatusLight color="#000000"/>
      </Group>
      <Group x={31} y={15}>
        <StatusLight color="#00ff00"/>
      </Group>
    </>
  );
}

function LockingTab() {
  return (
    <>
      <Rect x={-12}
            y={10.75}
            height={6}
            width={17}
            fill="#444444"
            cornerRadius={3}
      />
    </>
  );
}

function StatusLight({color}: {color: Color}) {
  return (
    <>
      <Circle x={0}
              y={0}
              radius={3}
              fill="#000000"
      />
      <Circle x={0}
              y={0}
              radius={2}
              fill={color}
      />
    </>
  );
}

function ReleaseHandle() {
  return (
    <>
      <Line
        points={[
          -18, -1,
          -16, 10,
          -18, 17
        ]}
        stroke="#fafafa"
        strokeWidth={1.5}
        tension={0.2}
      />
      <Line
        points={[
          18, -1,
          16, 10,
          18, 17
        ]}
        stroke="#fafafa"
        strokeWidth={1.5}
        tension={0.2}
      />
      <Line
        points={[
          -18, 17,
          -18, 19,
          18, 19,
          18, 17
        ]}
        stroke="#222222"
        strokeWidth={3}
        tension={0.2}
      />
    </>
  );
}

function Fan({backgroundColor}: FeatureProps) {
  return (
    <>
      <Circle x={0}
              y={0}
              radius={18}
              fill="#000000"
      />
      <Circle x={0}
              y={0}
              radius={10}
              fill={backgroundColor}
      />
      {
        [0, 90, 180, 270].map((rotation) => (
          <Line
            key={rotation}
            points={[
              -2, -8,
              -7, -12,
              -17, -11
            ]}
            stroke={backgroundColor}
            strokeWidth={2}
            tension={0.4}
            rotation={rotation}
          />
        ))
      }
    </>
  );
}
