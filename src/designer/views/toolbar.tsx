import React from "react";
import Konva from "konva";
import {useInventory} from "@/designer/inventory-context";
import {useUnitPreference} from "@/designer/unit-prefs-context";
import {useViewScope} from "@/designer/view-scope-context";
import styles from "@/designer/views/style.module.css";
import clsx from "clsx";
import zoomInIcon from "@/designer/icons/zoomIn.png";
import zoomOutIcon from "@/designer/icons/zoomOut.png";
import fitIcon from "@/designer/icons/fit.png";
import centerIcon from "@/designer/icons/center.png";
import downloadIcon from "@/designer/icons/download.png";
import ToggleSwitch from "@/shared/toggle-switch";

export default function Toolbar({stageRef}: { stageRef: React.RefObject<Konva.Stage | null> }) {
  const {inventory} = useInventory();
  const {useImperial, setUseImperial} = useUnitPreference();
  const {
    viewScope,
    scale,
    setScale,
    fitContents,
    centerContents,
    showDetail,
    setShowDetail,
    deviceFace,
    setDeviceFace,
  } = useViewScope();


  function zoomIn() {
    setScale(scale * 1.1);
  }

  function zoomOut() {
    setScale(scale / 1.1);
  }

  function downloadPng() {
    const stage = stageRef.current;
    if (!stage) return;

    // The whole drawing, not only the part of it that's on the canvas now.
    const margin = 20;
    const {x, y, width, height} = stage.getLayers()[0].getClientRect();
    const area = {x: x - margin, y: y - margin, width: width + 2 * margin, height: height + 2 * margin};
    // iPhones can't make an image of more than about 16 million pixels.
    const pixelRatio = Math.min(2, Math.sqrt(16_000_000 / (area.width * area.height)));
    const dataURL = stage.toDataURL({...area, pixelRatio});

    const link = document.createElement('a');
    link.download = 'export.png';
    link.href = dataURL;
    link.click();
  }

  function fitContentsToViewScope() {
    const item = inventory.getItem(viewScope);
    if (item) {
      fitContents(item);
    }
  }

  function centerContentsOnViewScope() {
    const item = inventory.getItem(viewScope);
    if (!item) {
      console.log("cannot center contents, no item found for viewScope", viewScope);
      return;
    }
    centerContents(item);
  }

  return <div className={styles.toolbar}>
    <button onClick={zoomIn} className={clsx(styles.iconButton, styles.zoomInButton)}>
      <img
        src={zoomInIcon}
        width={20}
        height={20}
        alt="Zoom In"
        title="Zoom In"
      />
    </button>
    {(scale * 100).toFixed(0)}%
    <button onClick={zoomOut} className={clsx(styles.iconButton, styles.zoomOutButton)}>
      <img
        src={zoomOutIcon}
        width={20}
        height={20}
        alt="Zoom Out"
        title="Zoom Out"
      />
    </button>
    <button onClick={fitContentsToViewScope} className={clsx(styles.iconButton, styles.fitContentsButton)}>
      <img
        src={fitIcon}
        width={20}
        height={20}
        alt="Fit Contents in Window"
        title="Fit Contents in Window"
      />
    </button>
    <button onClick={centerContentsOnViewScope} className={clsx(styles.iconButton, styles.centerContentsButton)}>
      <img
        src={centerIcon}
        width={20}
        height={20}
        alt="Center Contents in Window"
        title="Center Contents in Window"
      />
    </button>
    <div className={styles.spacer}/>
    <ToggleSwitch id="useImperial"
                  checked={useImperial}
                  onChange={(e) => setUseImperial(e.target.checked)}
                  uncheckedLabel="Metric"
                  checkedLabel="Imperial"
                  className={styles.unitToggle}
    />
    <ToggleSwitch id="showDetail"
                  checked={showDetail}
                  onChange={(e) => setShowDetail(e.target.checked)}
                  uncheckedLabel="Overview"
                  checkedLabel="Detail"
                  className={styles.unitToggle}
                  disabled={viewScope?.type !== "device" && viewScope?.type !== "rack"}
    />
    <ToggleSwitch id="deviceFace"
                  checked={deviceFace === "back"}
                  onChange={(e) => setDeviceFace(e.target.checked ? "back" : "front")}
                  uncheckedLabel="Front"
                  checkedLabel="Back"
                  className={styles.unitToggle}
                  disabled={!showDetail}
    />
    <button onClick={downloadPng} className={clsx(styles.iconButton, styles.downloadPngButton)}>
      <img
        src={downloadIcon}
        width={20}
        height={20}
        alt="Download Diagram"
        title="Download Diagram"
      />
    </button>
  </div>;
}
