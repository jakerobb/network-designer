import {Building, idMatches} from "@/designer/types";
import styles from "@/designer/sidebar/style.module.css";
import {useViewScope} from "@/designer/view-scope-context";
import {useSelection} from "@/designer/selection-context";
import {useFloor} from "@/designer/floor-context";
import {floorsFromTop, getShownFloor} from "@/designer/floors";
import React from "react";

type Props = {
  building: Building;
}

export default function BuildingDetails({building}: Props) {
  const {pushViewScope} = useViewScope();
  const {hover, setHover, unsetHover} = useSelection();
  const {floorId, showFloor} = useFloor();
  const shownFloor = getShownFloor(building, floorId);

  return (
    <div className={styles.buildingDetails}>
      <div>
        <div className={styles.floorsHeader}>
          Floors:
        </div>
        <div className={styles.floorsList}>
          {floorsFromTop(building).map((floor) => (
            <React.Fragment key={floor.id.id}>
              <div>
                <button type="button"
                        aria-pressed={floor === shownFloor}
                        className={styles.floorLink}
                        onClick={() => floor !== shownFloor && showFloor(floor.id)}>
                  {floor.label}
                </button>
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
