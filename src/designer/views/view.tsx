import React, {useEffect} from "react";
import {Group} from "react-konva";
import {useInventory} from "@/designer/inventory-context";
import NetworkDiagram from "@/designer/views/network-diagram";
import {useViewScope} from "@/designer/view-scope-context";
import {idMatches} from "@/designer/types";
import BuildingDiagram from "@/designer/views/building-diagram";
import FloorDiagram from "@/designer/views/floor-diagram";
import FloorSwitcher from "@/designer/views/floor-switcher";
import RackDiagram from "@/designer/views/rack-diagram";
import RoomDiagram from "@/designer/views/room-diagram";
import DeviceDiagram from "@/designer/views/device-diagram";
import styles from "./style.module.css"
import Breadcrumbs from "@/designer/views/breadcrumbs";
import Konva from "konva";
import ScrollingStage from "@/designer/views/scrolling-stage";
import Toolbar from "@/designer/views/toolbar";

export default function View() {
  const {inventory} = useInventory();
  const {
    viewScope,
    resetViewScope,
    scale,
    canvasSize,
    canvasOffset,
    setCanvasSize,
    fitContents,
    showDetail,
    deviceFace,
  } = useViewScope();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const controlsRef = React.useRef<HTMLDivElement>(null);
  const stageRef = React.useRef<Konva.Stage>(null);

  useEffect(() => {
    function updateSize() {
      if (containerRef.current && controlsRef.current) {
        const {offsetWidth, offsetHeight} = containerRef.current;
        const {offsetHeight: controlsHeight} = controlsRef.current;
        setCanvasSize({width: offsetWidth, height: offsetHeight - controlsHeight});
      }
    }

    updateSize(); // Initial size
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    resetViewScope(inventory.networks[0].id);
  }, []);

  useEffect(() => {
    const viewItem = inventory.getItem(viewScope);
    if (viewItem) {
      // This is the first time that the drawing's real size is known.
      fitContents(viewItem);
    }
  }, [viewScope]);

  let viewElements: React.JSX.Element[] = [];
  switch (viewScope?.type) {
    case "network":
      viewElements = inventory.networks.map((network, i) => (
        <NetworkDiagram key={i} network={network}/>
      ));
      break;
    case "building":
      viewElements = inventory.buildings.filter((building) => idMatches(viewScope, building.id)).map((building, i) => (
        <BuildingDiagram key={i} building={building}/>
      ));
      break;
    case "floor":
      viewElements = inventory.floors.filter((floor) => idMatches(viewScope, floor.id)).map((floor, i) => {
        const building = inventory.buildings.find((b) => b.floors.some((f) => idMatches(f.id, floor.id)));
        return (
          <FloorDiagram key={i} floor={floor} building={building}/>
        );
      });
      break;
    case "room":
      viewElements = inventory.rooms.filter((room) => idMatches(viewScope, room.id)).map((room, i) => {
        const building = inventory.buildings.find((b) => b.floors.some((f) => f.rooms?.some((r) => idMatches(r.id, room.id))));
        return (
          <RoomDiagram key={i} room={room} building={building}/>
        );
      });
      break;
    case "rack":
      viewElements = inventory.racks.filter((rack) => idMatches(viewScope, rack.id)).map((rack, i) => (
        <RackDiagram key={i} rack={rack} detail={showDetail} face={deviceFace} />
      ));
      break;
    case "device":
      viewElements = inventory.devices.filter((device) => idMatches(viewScope, device.id)).map((device, i) => (
        <DeviceDiagram key={i} device={device} detail={showDetail} face={deviceFace} />
      ));
      break;
  }

  return (
    <div ref={containerRef} className={styles.view}>
      <div ref={controlsRef} className={styles.viewControls}>
        <Breadcrumbs/>
        <Toolbar stageRef={stageRef}/>
      </div>
      <div className={styles.drawing}>
        <ScrollingStage size={canvasSize} offset={canvasOffset} scale={scale} stageRef={stageRef}>
          <Group x={2000 / scale} y={2000 / scale}>
            {viewElements}
          </Group>
        </ScrollingStage>
        <FloorSwitcher/>
      </div>
    </div>
  );
}
