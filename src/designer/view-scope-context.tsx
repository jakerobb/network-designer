import React, {createContext, ReactNode, useContext, useState} from "react";
import {
  Bounds,
  Device, Face,
  getBounds,
  getFaceSize,
  hasDimensions,
  Identifiable,
  Identifier, idMatches,
  isPhysicalItem,
  Link,
  Network,
  PhysicalItem
} from "@/designer/types";
import type {Rack} from "@/designer/types/rack";
import {useInventory} from "@/designer/inventory-context";
import {useSelection} from "@/designer/selection-context";

type ViewScopeContextType = {
  viewScope: Identifier | undefined;
  breadCrumbs: Array<Identifier>;
  resetViewScope: (identifier: Identifier) => void;
  pushViewScope: (identifier: Identifier) => void;
  popViewScope: (n?: number) => void;

  scale: number;
  setScale: (scale: number) => number;

  canvasOffset: {x: number; y: number};
  setCanvasOffset(offset: {x: number; y: number}): void;
  canvasSize: {width: number; height: number};
  setCanvasSize(size: {width: number; height: number}): void;
  setScaleFor(item: Identifiable): number | undefined;
  fitContents(item: Identifiable): void;
  centerContents(item: Identifiable, newScale?: number): void;

  showDetail: boolean;
  deviceFace: Face;
  setShowDetail: (show: boolean) => void;
  setDeviceFace: (face: Face) => void;
};

export const ViewScopeContext = createContext<ViewScopeContextType | undefined>(undefined);

export function useViewScope() {
  const context = useContext(ViewScopeContext);
  if (!context) {
    throw new Error("useViewScope must be used within a ViewScopeProvider");
  }
  return context;
}

export function ViewScopeProvider({children}: { children: ReactNode }) {
  const {inventory} = useInventory();
  const {setSelection, setHover} = useSelection();
  const [viewScope, setViewScope] = useState<Identifier | undefined>(undefined);
  const [breadCrumbs, setBreadCrumbs] = useState<Identifier[]>([]);
  const [scale, innerSetScale] = useState<number>(1);
  const [canvasOffset, setCanvasOffset] = useState({x: 0, y: 0});
  const [canvasSize, setCanvasSize] = useState({width: 1000, height: 1000});
  const [showDetail, setShowDetail] = useState<boolean>(false);
  const [deviceFace, setDeviceFace] = useState<Face>("front");

  function popViewScope(n: number = 1) {
    const newScope = breadCrumbs[breadCrumbs.length - n - 1];
    setViewScope(newScope);
    const newBreadCrumbs = breadCrumbs.slice(0, -n);
    setBreadCrumbs(newBreadCrumbs);
    fitContentsById(newScope);
  }

  function fitContentsById(newScope: Identifier) {
    const item = inventory.getItem(newScope);
    if (item) {
      fitContents(item);
    }
  }

  function pushViewScope(newScope: Identifier) {
    setSelection(undefined);
    setHover(undefined);
    setShowDetail(newScope.type === "rack" || newScope.type === "device");
    if (idMatches(newScope, viewScope)) {
      return;
    }
    if (breadCrumbs) {
      setBreadCrumbs([...breadCrumbs, newScope]);
    } else {
      setBreadCrumbs([]);
    }
    setViewScope(newScope);
    fitContentsById(newScope);
  }

  function setScale(newScale: number): number {
    if (isNaN(newScale)) {
      console.warn("Refusing to set NaN scale");
      return scale;
    }
    if (newScale === 0) {
      console.warn("Refusing to set zero scale");
      return scale;
    }
    innerSetScale(newScale);
    return newScale;
  }

  function fitContents(item: Identifiable) {
    if (item) {
      const newScale = setScaleFor(item);
      centerContents(item, newScale);
    }
  }

  function setScaleForNetwork(viewItem: Network): number | undefined {
    const {width, length} = getBounds(...viewItem.buildings);
    const scaleX = canvasSize.width / width;
    const scaleY = canvasSize.height / length;
    const newScale = Math.min(scaleX, scaleY) / 1.1;
    if (scale !== newScale) {
      return setScale(newScale);
    }
  }

  function setScaleForPhysicalItem(viewItem: PhysicalItem): number | undefined {
    if (hasDimensions(viewItem.geometry)) {
      const {width, length} = getItemBounds(viewItem)!;
      const scaleX = canvasSize.width / width;
      const scaleY = canvasSize.height / length;
      const newScale = Math.min(scaleX, scaleY) / 1.1;
      if (scale !== newScale) {
        return setScale(newScale);
      }
    } else {
      console.log("viewItem has no dimensions");
    }
  }

  function setScaleForDevice(viewItem: Device): number {
    return setScale(1); // todo
  }

  function setScaleForLink(viewItem: Link): number {
    return setScale(1); // todo
  }

  function setScaleFor(viewItem: Identifiable): number | undefined {
    switch (viewItem.id.type) {
      case "network":
        return setScaleForNetwork(viewItem as Network);
      case "building":
      case "floor":
      case "room":
      case "rack":
        return setScaleForPhysicalItem(viewItem as PhysicalItem);
      case "device":
        return setScaleForDevice(viewItem as Device);
      case "link":
        return setScaleForLink(viewItem as Link);
      case "port":
      case "device-definition":
        console.warn("Unsupported viewItem type:", viewItem.id.type);
        return setScale(1);
      default:
        console.warn("Unknown viewItem type:", viewItem.id.type);
        return setScale(1);
    }
  }

  // Racks and devices have no position of their own. They're drawn at the origin.
  function boundsAtOrigin(width: number, length: number): Bounds {
    return {minX: 0, maxX: width, minY: 0, maxY: length, width, length, centerX: width / 2, centerY: length / 2};
  }

  function getItemBounds(item: Identifiable): Bounds | undefined {
    if (item.id.type === "rack") {
      const rack = item as Rack;
      const {width, length} = rack.geometry.dimensions!;
      return boundsAtOrigin(width, showDetail ? rack.getFaceHeight() : length);
    } else if (item.id.type === "device") {
      const {definition} = item as Device;
      const {width, height} = getFaceSize(definition);
      return boundsAtOrigin(width, showDetail ? height : definition.dimensions.length);
    } else if (isPhysicalItem(item)) {
      return getBounds(item);
    } else if (item.id.type === "network") {
      const network = item as Network;
      return getBounds(...network.buildings);
    } else {
      console.log("cannot get bounds, item is not physical", item);
    }
  }

  function centerContents(item: Identifiable, newScale = scale) {
    const bounds = getItemBounds(item as PhysicalItem);
    if (!bounds) {
      return;
    }
    const CONTENT_OFFSET = 2000; // same as the Group offset
    console.log("centering contents for", item, "with bounds", bounds);
    const scrollLeft = (bounds.centerX * newScale + CONTENT_OFFSET) - canvasSize.width / 2;
    const scrollTop = (bounds.centerY * newScale + CONTENT_OFFSET) - canvasSize.height / 2;
    console.log("new offset:", {scrollLeft, scrollTop});
    setCanvasOffset({x: -scrollLeft, y: -scrollTop});
  }

  function resetViewScope(newScope: Identifier) {
    setViewScope(newScope);
    setBreadCrumbs([newScope]);
    fitContentsById(newScope);
  }

  return (
    <ViewScopeContext.Provider value={{
      viewScope,
      breadCrumbs,
      resetViewScope,
      popViewScope,
      pushViewScope,
      scale,
      setScale,
      setScaleFor,
      canvasOffset,
      setCanvasOffset,
      canvasSize,
      setCanvasSize,
      fitContents,
      centerContents,
      showDetail,
      deviceFace,
      setShowDetail,
      setDeviceFace,
    }}>
      {children}
    </ViewScopeContext.Provider>
  );
}
