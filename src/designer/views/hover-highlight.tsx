import React from "react";
import {Rect} from "react-konva";
import {Identifier, idMatches} from "@/designer/types";
import {useSelection} from "@/designer/selection-context";
import {useViewScope} from "@/designer/view-scope-context";
import {pressHandlers} from "@/designer/views/press-handlers";

type Props = {
  x: number,
  y: number,
  width: number,
  height: number,
  itemId: Identifier,
}

export default function HoverHighlight({x, y, width, height, itemId}: Props) {
  const {selection, setSelection, hover, setHover, unsetHover} = useSelection();
  const {breadCrumbs, pushViewScope} = useViewScope();
  const {scale} = useViewScope();
  const hoverColor = "#0000ff";
  const selectedColor = "#00ff00"
  function onClick() {
    if (idMatches(itemId, selection)) {
      setSelection(undefined);
    } else {
      setSelection(itemId);
    }
  }

  function onDoubleClick() {
    if (breadCrumbs[breadCrumbs.length - 1] !== itemId) {
      pushViewScope(itemId);
    }
    setSelection(itemId);
  }

  return (
    <>
      <Rect
        x={x}
        y={y}
        width={width}
        height={height}
        stroke={idMatches(selection, itemId) ? selectedColor : idMatches(hover, itemId) ? hoverColor : 'transparent'}
        shadowBlur={idMatches(hover, itemId) ? 5 : 0}
        onMouseEnter={() => setHover(itemId)}
        onMouseLeave={() => unsetHover(itemId)}
        {...pressHandlers(onClick, onDoubleClick)}
        strokeWidth={2 / scale}
        cornerRadius={0}
      />
    </>
  );
}
