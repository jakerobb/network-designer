import {Building, idMatches} from "@/designer/types";
import styles from "@/designer/sidebar/style.module.css";
import {useViewScope} from "@/designer/view-scope-context";
import {useSelection} from "@/designer/selection-context";
import {useFloor} from "@/designer/floor-context";
import clsx from "clsx";
import React from "react";

type Props = {
  building: Building;
}

export default function BuildingDetails({building}: Props) {
  const {pushViewScope} = useViewScope();
  const {hover, setHover, unsetHover} = useSelection();
  const {floorId, setFloorId} = useFloor();

  return (
    <div className={styles.buildingDetails}>
      <div>
        <div className={styles.floorsHeader}>
          Floors:
        </div>
        <div className={styles.floorsList}>
          {building.floors.map((floor, index) => (
            <React.Fragment key={index}>
              <div className={styles.floorLabel}>
                <a onClick={
                  () => {
                    setFloorId(floor.id);
                  }
                } className={clsx(idMatches(floorId, floor.id) && styles.activeFloor)}>{floor.label}</a>
              </div>
              <div className={styles.floorsList}>
                {floor.rooms.map((room, index) => (
                  <div key={index} className={styles.room}>
                  <span className={idMatches(hover, room.id) ? styles.hovered : ''}
                        onMouseEnter={() => setHover(room.id)}
                        onMouseLeave={() => unsetHover(room.id)}
                        onDoubleClick={() => {
                          pushViewScope(room.id)
                        }}>{room.label}</span>
                  </div>
                ))}
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
