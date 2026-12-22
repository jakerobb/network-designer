import {Floor, idMatches} from "@/designer/types";
import styles from "@/designer/sidebar/style.module.css";
import {useViewScope} from "@/designer/view-scope-context";
import {useSelection} from "@/designer/selection-context";

type Props = {
  floor: Floor;
}

export default function FloorDetails({floor}: Props) {
  const {pushViewScope} = useViewScope();
  const {hover, setHover, unsetHover} = useSelection();

  return (
    <div className={styles.floorDetails}>
      <div>
        <div className={styles.floorsHeader}>
          Rooms:
        </div>
        <div className={styles.floorsList}>
          {floor.rooms.map((room, index) => (
            <div key={index} className={styles.room}>
              <span className={idMatches(hover, floor.id) ? styles.hovered : ''}
                    onMouseEnter={() => setHover(floor.id)}
                    onMouseLeave={() => unsetHover(floor.id)}
                    onDoubleClick={() => {
                pushViewScope(room.id)
              }}>{room.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
