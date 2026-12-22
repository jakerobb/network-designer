import {idMatches, Network} from "@/designer/types";
import styles from "@/designer/sidebar/style.module.css";
import {useViewScope} from "@/designer/view-scope-context";
import {useSelection} from "@/designer/selection-context";

type Props = {
  network: Network;
}

export default function NetworkDetails({network}: Props) {
  const {pushViewScope} = useViewScope();
  const {hover, setHover, unsetHover} = useSelection();

  return (
    <div className={styles.networkDetails}>
      <div>
        <div className={styles.buildingsHeader}>
          Buildings:
        </div>
        <div className={styles.buildingsList}>
          {network.buildings.map((building, index) => (
            <div key={index} className={styles.building}>
              <span className={idMatches(hover, building.id) ? styles.hovered : ''}
                    onMouseEnter={() => setHover(building.id)}
                    onMouseLeave={() => unsetHover(building.id)}
                    onDoubleClick={() => {
                pushViewScope(building.id)
              }}>{building.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
