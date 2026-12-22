import styles from "./style.module.css";
import {useSelection} from "@/designer/selection-context";
import {useInventory} from "@/designer/inventory-context";
import NetworkDetails from "@/designer/sidebar/network-details";
import BuildingDetails from "@/designer/sidebar/building-details";
import FloorDetails from "@/designer/sidebar/floor-details";
import RoomDetails from "@/designer/sidebar/room-details";
import RackDetails from "@/designer/sidebar/rack-details";
import DeviceDetails from "@/designer/sidebar/device-details";
import LinkDetails from "@/designer/sidebar/link-details";
import {
  Building,
  Device,
  Floor,
  Geometry,
  Identifiable,
  IdentifiableType,
  Identifier,
  idMatches,
  isDeviceOrRack,
  isPhysicalItem,
  isPhysicalSpace,
  Link,
  Network,
  Room,
  XYPosition
} from "@/designer/types";
import {Rack} from "@/designer/types/rack";
import {useViewScope} from "@/designer/view-scope-context";
import React, {useEffect, useState} from "react";
import GeometryDetails from "@/designer/sidebar/geometry-details";
import PositionDetails from "@/designer/sidebar/position-details";

export default function SelectionDetails() {
  const {selection} = useSelection();
  const {inventory, setInventory} = useInventory();
  const {viewScope, pushViewScope} = useViewScope();
  const [sameItem, setSameItem] = useState(false);
  const [detailId, setDetailId] = useState<Identifier | undefined>(undefined);
  const [detailItem, setDetailItem] = useState<Identifiable | undefined>(undefined);

  useEffect(() => {
    const newDetailId = selection === undefined ? viewScope : selection;
    setDetailId(newDetailId);
    setDetailItem(inventory.getItem(newDetailId));
    const matches = idMatches(newDetailId, viewScope);
    setSameItem(matches);
  }, [selection, viewScope, inventory]);


  const renderDetails = () => {
    const detailSections: React.JSX.Element[] = [];
    if (detailId) {
      if (detailItem) {
        if (isPhysicalItem(detailItem)) {
          function setPosition(position: XYPosition) {
            if (detailId) {
              const newInventory = inventory.updateItemPosition(detailId, position);
              setInventory(newInventory);
            }
          }

          if (isPhysicalSpace(detailItem)) {
            detailSections.push(<PositionDetails key={detailSections.length}
                                                 position={detailItem.position}
                                                 setPosition={setPosition}/>);
          } else if (isDeviceOrRack(detailItem)) {
            const itemPosition = inventory.getItemPosition(detailId);
            detailSections.push(<PositionDetails key={detailSections.length}
                                                 position={itemPosition.position}
                                                 setPosition={setPosition}/>);
          }

          function setGeometry(geometry: Geometry) {
            if (isPhysicalSpace(detailItem)) {
              const newInventory = inventory.updateItemGeometry(detailId!, geometry);
              setInventory(newInventory);
            }
          }

          detailSections.push(<GeometryDetails key={detailSections.length}
                                               geometry={detailItem.geometry}
                                               setGeometry={setGeometry}/>);
        }
        switch (detailId.type) {
          case "network":
            detailSections.push(<NetworkDetails key={detailSections.length} network={detailItem as Network}/>);
            break;
          case "building":
            detailSections.push(<BuildingDetails key={detailSections.length} building={detailItem as Building}/>);
            break;
          case "floor":
            detailSections.push(<FloorDetails key={detailSections.length} floor={detailItem as Floor}/>);
            break;
          case "room":
            detailSections.push(<RoomDetails key={detailSections.length} room={detailItem as Room}/>);
            break;
          case "rack":
            detailSections.push(<RackDetails key={detailSections.length} rack={detailItem as Rack}/>);
            break;
          case "device":
            detailSections.push(<DeviceDetails key={detailSections.length} device={detailItem as Device}/>);
            break;
          case "link":
            detailSections.push(<LinkDetails key={detailSections.length} link={detailItem as Link}/>);
            break;
          default:
            detailSections.push(<span key={detailSections.length}>Unknown selection type: {detailId.type}</span>);
        }
      } else {
        detailSections.push(<span key={detailSections.length}>Invalid selection -- ID {JSON.stringify(detailId)} not found in inventory</span>);
      }
    } else {
      detailSections.push(<span key={detailSections.length}>No selection</span>);
    }

    return <>{detailSections}</>;
  };

  function displayTypeName(type: IdentifiableType) {
    switch (type) {
      case "network":
        return "Network";
      case "building":
        return "Building";
      case "floor":
        return "Floor";
      case "room":
        return "Room";
      case "rack":
        return "Rack";
      case "device":
        return "Device";
      case "link":
        return "Link";
      default:
        return "Unknown";
    }
  }

  return (
    <div className={styles.details}>
      <h2>Selection Details</h2>
      <>
        {detailId && detailItem && (
          <div>
            <div>
              <button onClick={() => pushViewScope(detailId)}
                      disabled={sameItem}>
                View this item
              </button>
            </div>
            <div className={styles.detailsHeading}>
              <span className={styles.detailsType}>{displayTypeName(detailId.type)}:</span>
              <span className={styles.detailsLabel}>{detailItem.label}</span>
            </div>
          </div>
        )}
        {renderDetails()}
      </>
    </div>
  );
}
