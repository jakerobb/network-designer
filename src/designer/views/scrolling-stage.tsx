import React, {useCallback, useEffect, useRef, useState} from "react";
import {Layer, Stage} from "react-konva";
import Konva from "konva";
import styles from "./style.module.css";

/** The width and height of the area that can be scrolled. */
const AREA_SIZE = 5000;

// How far the canvas extends past what's visible, on every side. It moves once half of that has been scrolled into view.
const MARGIN = 300;

type Props = {
  size: {width: number; height: number};
  /** Where to scroll to, as negative numbers. */
  offset: {x: number; y: number};
  scale: number;
  stageRef: React.RefObject<Konva.Stage | null>;
  children: React.ReactNode;
};

/**
 * A large drawing that scrolls. The canvas covers only the part that's visible, and follows it, because a canvas as big as
 * the whole drawing takes hundreds of megabytes, and an iPhone doesn't show it at all.
 */
export default function ScrollingStage({size, offset, scale, stageRef, children}: Props) {
  const viewPortRef = useRef<HTMLDivElement>(null);
  const [corner, setCorner] = useState({x: -MARGIN, y: -MARGIN});

  const followScroll = useCallback(() => {
    const {scrollLeft, scrollTop} = viewPortRef.current!;
    const x = Math.round(scrollLeft) - MARGIN;
    const y = Math.round(scrollTop) - MARGIN;
    setCorner((current) => Math.max(Math.abs(x - current.x), Math.abs(y - current.y)) > MARGIN / 2 ? {x, y} : current);
  }, []);

  useEffect(() => {
    viewPortRef.current!.scrollLeft = -offset.x;
    viewPortRef.current!.scrollTop = -offset.y;
    followScroll();
  }, [offset, followScroll]);

  return (
    <div ref={viewPortRef} style={size} className={styles.viewPort} onScroll={followScroll}>
      <div style={{width: AREA_SIZE, height: AREA_SIZE}} className={styles.scrollArea}>
        <Stage ref={stageRef}
               width={size.width + 2 * MARGIN}
               height={size.height + 2 * MARGIN}
               x={-corner.x}
               y={-corner.y}
               scale={{x: scale, y: scale}}
               style={{transform: `translate(${corner.x}px, ${corner.y}px)`}}>
          <Layer>{children}</Layer>
        </Stage>
      </div>
    </div>
  );
}
