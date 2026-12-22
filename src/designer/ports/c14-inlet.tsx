import {Rect} from "react-konva";
import Trapezoid from "@/designer/shapes/trapezoid";

type Props = {
  drawSurround?: boolean
}

export default function C14Inlet({drawSurround = true}: Props) {
  return (
    <>
      {drawSurround && (<Surround/>)}
      <Socket />
      <Prongs />
    </>
  )
}

function Surround() {
  return (
    <Rect
      x={-13}
      y={-11.5}
      width={26}
      height={21}
      fill="#444444"
      stroke="#555555"
      cornerRadius={1}
    />
  );
}

function Socket() {
  return (
    <>
      <Rect
        x={-10}
        y={-3}
        width={20}
        height={9}
        fill="#000000"
        stroke="#000000"
        strokeWidth={3}
        lineCap="round"
        cornerRadius={1}
      />
      <Trapezoid x={-7} y={-10} topWidth={14} bottomWidth={24} height={10} cornerRadius={3} color="#000000"/>
    </>
  );
}

function Prongs() {
  return (
    <>
      <Rect
        x={-7}
        y={-1}
        width={2}
        height={4}
        fill="#dddddd"
      />
      <Rect
        x={5}
        y={-1}
        width={2}
        height={4}
        fill="#dddddd"
      />
      <Rect
        x={-1}
        y={-5}
        width={2}
        height={4}
        fill="#dddddd"
      />
    </>
  );
}
