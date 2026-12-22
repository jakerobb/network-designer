import {
  Geometry,
  getBounds,
  hasDimensions,
  hasPoints,
  PhysicalSpace
} from "@/designer/types";
import React from "react";
import styles from "@/designer/sidebar/style.module.css";
import Dimension from "@/designer/dimension";
import {useUnitPreference} from "@/designer/unit-prefs-context";

type Props = {
  geometry: Geometry;
  setGeometry(geometry: Geometry): void;
}

export default function GeometryDetails({geometry, setGeometry}: Props) {
  // todo: support converting dimensions to points
  // todo: support converting points to dimensions

  const {useImperial} = useUnitPreference();
  const smallIncrement = useImperial ? 25.4 / 32 : 1; // 1/32 inch or 1mm
  const largeIncrement = useImperial ? 25.4 : 10; // 1 inch or 10mm
  const veryLargeIncrement = useImperial ? 25.4 * 12 : 100; // 1 inch or 10mm

  function nudgeDimension(dx: number, dy: number) {
    return (event: React.MouseEvent<HTMLButtonElement>) => {
      const increment = event.shiftKey ? event.altKey ? veryLargeIncrement : largeIncrement : smallIncrement;
      const newGeometry: Geometry = {...geometry};
      const oldDimensions = geometry.dimensions!;
      newGeometry.dimensions = {
        width: oldDimensions.width + dx * increment,
        length: oldDimensions.length + dy * increment,
        height: oldDimensions.height,
      };
      setGeometry(newGeometry);
    };
  }

  const nudgeNarrower = nudgeDimension(-1, 0);
  const nudgeLonger = nudgeDimension(0, -1);
  const nudgeWider = nudgeDimension(1, 0);
  const nudgeShorter = nudgeDimension(0, 1);

  function nudgePoint(index: number, dx: number, dy: number) {
    return (event: React.MouseEvent<HTMLButtonElement>) => {
      const increment = event.shiftKey ? event.altKey ? veryLargeIncrement : largeIncrement : smallIncrement;
      const newGeometry: Geometry = {...geometry};
      const points = newGeometry.points!;
      points[index] = {
        x: points[index].x + dx * increment,
        y: points[index].y + dy * increment,
      }
      setGeometry(newGeometry);
    };
  }

  const nudgeLeft = (index: number) => nudgePoint(index, -1, 0);
  const nudgeUp = (index: number) => nudgePoint(index, 0, -1);
  const nudgeRight = (index: number) => nudgePoint(index, 1, 0);
  const nudgeDown = (index: number) => nudgePoint(index, 0, 1);


  if (hasDimensions(geometry)) {
    return (
      <div key="geometry" className={styles.dimensions}>
        <div className={styles.dimensionsHeader}>Dimensions</div>
        <div>
          Width:
          <Dimension millimeters={geometry.dimensions.width}/>
          <button onClick={nudgeNarrower}>-</button>
          <button onClick={nudgeWider}>+</button>
        </div>
        <div>
          Length:
          <Dimension millimeters={geometry.dimensions.length}/>
          <button onClick={nudgeShorter}>-</button>
          <button onClick={nudgeLonger}>+</button>
        </div>
        {geometry.dimensions.height !== undefined && <div>Height: <Dimension millimeters={geometry.dimensions.height}/></div>}
      </div>
    );
  } else if (hasPoints(geometry)) {
    const fauxItem: PhysicalSpace = {
      id: {
        type: "room",
        id: "faux-id",
      },
      label: "Faux Item",
      geometry: geometry,
      position: {x: 0, y: 0},
    };
    const bounds = getBounds(fauxItem);
    return (
      <div key="geometry">
        <div className={styles.dimensions}>
          <div className={styles.dimensionsHeader}>Dimensions</div>
          <div>Width: <Dimension millimeters={bounds.width}/></div>
          <div>Length: <Dimension millimeters={bounds.length}/></div>
        </div>
        <div className={styles.points}>
          <div className={styles.pointsHeader}>Points</div>
          {geometry.points.map((point, index) => (
            <div key={index}>
              <div>
                <span>
                  X:
                  <Dimension millimeters={point.x}/>
                  <button onClick={nudgeLeft(index)}>-</button>
                  <button onClick={nudgeRight(index)}>+</button>
                </span>
                <span>
                  Y:
                  <Dimension millimeters={point.y}/>
                  <button onClick={nudgeUp(index)}>-</button>
                  <button onClick={nudgeDown(index)}>+</button>
                </span>
              </div>
            </div>
          ))}

        </div>
      </div>
    );
  } else {
    return null;
  }
}
