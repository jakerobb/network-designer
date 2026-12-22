import {Rect} from "react-konva";
import C14Inlet from "@/designer/ports/c14-inlet";

export default function LockingC14Inlet() {
  return (
    <>
      <Surround />
      <C14Inlet drawSurround={false} />
      <LockingTab />
    </>
  );
}

function Surround() {
  return (
    <Rect
      x={-17}
      y={-13.5}
      width={34}
      height={27}
      fill="#444444"
      stroke="#555555"
    />
  );
}
function LockingTab() {
  return (
    <>
      <Rect
        x={20}
        y={-5}
        width={6}
        height={9}
        fill="#888888"
      />
      <Rect
        x={23}
        y={-5}
        width={2}
        height={9}
        fill="#bbbbbb"
      />
    </>
  );
}
