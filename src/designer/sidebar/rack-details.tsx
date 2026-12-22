import {Rack} from "@/designer/types/rack";
import {useInventory} from "@/designer/inventory-context";
import {Device, DeviceRackPosition, idMatches} from "@/designer/types";
import styles from "@/designer/sidebar/style.module.css";
import Dimension from "@/designer/dimension";
import {useSelection} from "@/designer/selection-context";
import clsx from "clsx";
import {useViewScope} from "@/designer/view-scope-context";

type Props = {
  rack: Rack;
}

export default function RackDetails({rack}: Props) {
  const {inventory} = useInventory();
  const {pushViewScope} = useViewScope();
  const {hover, setHover, unsetHover} = useSelection();

  const devices = rack.devices
    .sort((a, b) => b.rackUnit - a.rackUnit)
    .map((devicePosition) => {
      const device = inventory.getItem(devicePosition.deviceId) as Device | undefined;
      if (device === undefined) {
        console.warn("Device not found in inventory:", devicePosition.deviceId, devicePosition);
      }
      return {
        ...devicePosition,
        device: device,
      }
    });

  const frontDevices = devices.filter((devicePosition) => devicePosition.rail === "front");
  const backDevices = devices.filter((devicePosition) => devicePosition.rail === "back");

  function rackPositionLabel(devicePosition: DeviceRackPosition): string {
    const rackUnits = devicePosition.device?.definition.rackUnits || 1;
    if (rackUnits === 1) {
      return `${devicePosition.rackUnit}U`;
    } else {
      return `${devicePosition.rackUnit - rackUnits + 1}-${devicePosition.rackUnit}U`;
    }
  }

  function maxPowerUsage() {
    let unknown = false;
    let total = 0;
    for (const devicePosition of devices) {
      const device = devicePosition.device;
      const definition = device?.definition;
      const powerUsage = definition?.peakPowerConsumption;
      if (powerUsage === undefined) {
        unknown = true;
      } else {
        total += powerUsage;
      }
    }

    if (total === 0 && unknown) {
      return "unknown";
    }
    return (unknown ? ">" : "") + total + " watts";

    // todo make this more detailed, with PoE analysis
  }

  return (
    <div className={styles.rackDetails}>
      <div className={styles.rackCapacity}>
        <div className={styles.capacityHeader}>
          Capacity:
        </div>
        <div className={styles.rackUnits}>
          <span className={styles.rackUnitsLabel}>Rack Units: </span>
          <span className={styles.rackUnitsValue}>{rack.rackUnits}</span>
        </div>
        <div className={styles.mountableDepth}>
          <span className={styles.mountableDepthLabel}>Mountable Depth: </span>
          <span className={styles.mountableDepthValue}><Dimension millimeters={rack.mountableDepth}/></span>
        </div>
      </div>
      <div className={styles.rackDevices}>
        {frontDevices.length > 0 && (
          <>
            <div className={styles.devicesHeader}>
              Front Rail:
            </div>
            <div className={styles.devicesList}>
              {frontDevices.map((devicePosition, index) => {
                const device = devicePosition.device;
                const definition = device?.definition;
                if (!device) {
                  console.warn("Device not found in inventory:", devicePosition);
                  return;
                }
                if (!definition) {
                  console.warn("Definition not available:", devicePosition);
                  return;
                }
                return (
                  <div key={index}
                       className={clsx(styles.deviceInRack, idMatches(hover, device?.id) ? styles.hovered : '')}
                       onDoubleClick={() => {
                         pushViewScope(device.id)
                       }}
                       onMouseEnter={() => setHover(device?.id)}
                       onMouseLeave={() => unsetHover(device?.id)}>
                    <span className={styles.rackPositionLabel}>{rackPositionLabel(devicePosition)}: </span>
                    <span className={styles.deviceLabel}>{device?.label || definition?.displayName}</span>
                  </div>
                );
              })}
            </div>
          </>
        )}
        {backDevices.length > 0 && (
          <>
            <div className={styles.devicesHeader}>
              Back Rail:
            </div>
            <div className={styles.devicesList}>
              {backDevices.map((devicePosition, index) => {
                const device = devicePosition.device;
                const definition = device?.definition;
                if (!device) {
                  console.warn("Device not found in inventory:", devicePosition);
                  return;
                }
                if (!definition) {
                  console.warn("Definition not available:", devicePosition);
                  return;
                }
                return (
                  <div key={index}
                       className={clsx(styles.deviceInRack, idMatches(hover, device?.id) ? styles.hovered : '')}
                       onMouseEnter={() => setHover(device?.id)}
                       onMouseLeave={() => unsetHover(device?.id)}
                       onDoubleClick={() => {
                         pushViewScope(device.id)
                       }}>
                    <span className={styles.rackPositionLabel}>{rackPositionLabel(devicePosition)}: </span>
                    <span className={styles.deviceLabel}>{device?.label || definition?.displayName}</span>
                  </div>
                );
              })}
            </div>
          </>
        )}
        <div className={styles.rackPower}>
          <div className={styles.powerHeader}>
            Power:
          </div>
          <div className={styles.powerUsage}>
            <span className={styles.powerUsageLabel}>Max Usage: </span>
            <span className={styles.powerUsageValue}>{maxPowerUsage()}</span>
          </div>
        </div>
        {/*<div className={styles.jsonDetails}>*/}
        {/*  {JSON.stringify(rack, null, 2)}*/}
        {/*</div>*/}
      </div>
    </div>
  )
    ;
}
