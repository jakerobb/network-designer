import {useFloor} from "@/designer/floor-context";
import {floorsFromTop, getShownFloor} from "@/designer/floors";
import {useInventory} from "@/designer/inventory-context";
import {Building, Network} from "@/designer/types";
import {useViewScope} from "@/designer/view-scope-context";
import styles from "./style.module.css";

/** Buttons for the floors of the building that's shown, over a corner of the drawing. */
export default function FloorSwitcher() {
  const {inventory} = useInventory();
  const {viewScope} = useViewScope();
  const {floorId, showFloor} = useFloor();

  const item = inventory.getItem(viewScope);
  let building: Building | undefined;
  if (viewScope?.type === "building") {
    building = item as Building | undefined;
  } else if (viewScope?.type === "network") {
    // With several buildings, it wouldn't be clear whose floors these are.
    const buildings = (item as Network | undefined)?.buildings;
    building = buildings?.length === 1 ? buildings[0] : undefined;
  }
  if (!building || building.floors.length < 2) {
    return null;
  }

  const shownFloor = getShownFloor(building, floorId);
  return (
    <div role="group" aria-label="Floor" className={styles.floorSwitcher}>
      {floorsFromTop(building).map((floor) => (
        <button key={floor.id.id}
                type="button"
                aria-pressed={floor === shownFloor}
                className={styles.floorButton}
                onClick={() => floor !== shownFloor && showFloor(floor.id)}>
          {floor.label}
        </button>
      ))}
    </div>
  );
}
