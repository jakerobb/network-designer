import {Identifier, idMatches, Room} from "@/designer/types";
import styles from "@/designer/sidebar/style.module.css";
import {useViewScope} from "@/designer/view-scope-context";
import {useSelection} from "@/designer/selection-context";
import {useInventory} from "@/designer/inventory-context";

type Props = {
  room: Room;
}

export default function RoomDetails({room}: Props) {
  const {inventory} = useInventory();
  const {pushViewScope} = useViewScope();
  const {hover, setHover, unsetHover} = useSelection();

  const racks = room.items.filter(item => item.itemId.type === 'rack');
  const devices = room.items.filter(item => item.itemId.type === 'device');

  function ListEntry({id, className}: {id: Identifier, className: string | undefined}) {
    const item = inventory.getItem(id);
    if (!item) {
      return null;
    }
    return (
      <div className={className}>
              <span className={idMatches(hover, id) ? styles.hovered : ''}
                    onMouseEnter={() => setHover(id)}
                    onMouseLeave={() => unsetHover(id)}
                    onDoubleClick={() => {
                      pushViewScope(id)
                    }}>
                {item.label}
              </span>
      </div>
    )
  }

  return (
    <div className={styles.roomDetails}>
      <div>
        {racks.length > 0 && (<>
          <div className={styles.racksHeader}>
            Racks:
          </div>
          <div className={styles.racksList}>
            {racks.map((rackPosition, index) => (
              <ListEntry key={index} id={rackPosition.itemId} className={styles.rack} />
            ))}
          </div>
        </>)}
        {devices.length > 0 && (<>
          <div className={styles.devicesHeader}>
            Devices:
          </div>
          <div className={styles.devicesList}>
            {devices.map((devicePosition, index) => (
              <ListEntry key={index} id={devicePosition.itemId} className={styles.device}/>
            ))}
          </div>
        </>)}
      </div>
    </div>
  );
}
