import {
  rectangularFeature,
} from "@/designer/rectangular-feature";
import Db9 from "@/designer/ports/db9";
import nema515R from "@/designer/ports/nema-5-15R";
import LockingC14Inlet from "@/designer/catalog/unifi/locking-c14-inlet";
import fixedPowerCord from "@/designer/features/fixed-power-cord";
import rj45 from "@/designer/ports/rj45";
import sfp from "@/designer/ports/sfp";
import Crps from "@/designer/features/crps";
import unifiFan from "@/designer/catalog/unifi/unifi-fan";
import HddBay from "@/designer/catalog/unifi/hddBay";
import SsdBay from "@/designer/catalog/unifi/ssdBay";
import Blank from "@/designer/features/blank";
import UsbB from "@/designer/ports/usb-b";
import {Rack} from "@/designer/types/rack";

export type FeaturePosition = {
  x: number;
  y: number;
  rotation?: number;
  face: Face;
}

export type PortSpeed = 10 | 100 | 1000 | 2500 | 5000 | 10000 | 25000 | 40000 | 100000;
export type PortType = "RJ45" | "SFP" | "SFP+" | "SFP28" | "QSFP28" | "IEC-C14" | "IEC-C20" | "NEMA-5-15R" | "NEMA-5-20R" | "Unifi-SmartPower" | "USB-A" | "USB-B" | "USB-C" | "DB9";
export type PoEType = "PoE" | "PoE+" | "PoE++" | "PoE+++";
export type FeatureType = "LCM" | "Fan" | "CRPS" | "FixedPowerCord" | "HDDBay" | "SSDBay" | "Visual";
export type Face = "front" | "back";
export type DeviceType = "switch" | "gateway" | "access-point" | "pdu" | "ups" | "nas" | "patch-panel";
export type IdentifiableType = "network" | "building" | "floor" | "room" | "rack" | "device" | "port" | "link" | "device-definition";

export type Identifier = {
  type: IdentifiableType;
  id: string;
}

export function idMatches(id1: Identifier | undefined, id2: Identifier | undefined) {
  if (id1 == undefined || id2 == undefined) {
    return false;
  }
  return id1.type === id2.type && id1.id === id2.id;
}

export type Identifiable = {
  id: Identifier;
  label: string;
}

export type Color = string;

export type XYPosition = {
  x: number;
  y: number;
}

export type Dimensions = {
  height?: number;
  width: number;
  length: number;
}

export type WithDimensions = {
  dimensions: Dimensions;
  points?: never;
};

type WithPoints = {
  points: XYPosition[];
  height?: number;
  dimensions?: never;
};

export type Geometry = WithDimensions | WithPoints;

export function hasDimensions(geom: Geometry): geom is WithDimensions {
  return "dimensions" in geom;
}

export function hasPoints(geom: Geometry): geom is WithPoints {
  return "points" in geom;
}

export function isPhysicalItem(item?: Identifiable): item is PhysicalItem {
  return item !== undefined && "geometry" in item;
}

export function isPhysicalSpace(item?: Identifiable): item is PhysicalSpace {
  return item !== undefined && "geometry" in item && "position" in item;
}

export function isDeviceOrRack(item?: Identifiable): item is Device | Rack {
  return item !== undefined && (item.id.type === "device" || item.id.type === "rack");
}

export type PhysicalItem = Identifiable & {
  geometry: Geometry;
}

export type PhysicalSpace = PhysicalItem & {
  position: XYPosition;
}

export type Bounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  width: number;
  length: number;
  centerX: number;
  centerY: number;
}

export function getBounds(...items: PhysicalItem[]): Bounds {
  let minX = NaN;
  let maxX = NaN;
  let minY = NaN;
  let maxY = NaN;
  items.forEach((item) => {
    if (isPhysicalSpace(item)) {
      if (hasDimensions(item.geometry)) {
        if (item.geometry.dimensions && item.position) {
          if (isNaN(minX) || item.position.x < minX) {
            minX = item.position.x;
          }
          if (isNaN(maxX) || item.position.x + item.geometry.dimensions.width > maxX) {
            maxX = item.position.x + item.geometry.dimensions.width;
          }
          if (isNaN(minY) || item.position.y < minY) {
            minY = item.position.y;
          }
          if (isNaN(maxY) || item.position.y + item.geometry.dimensions.length > maxY) {
            maxY = item.position.y + item.geometry.dimensions.length;
          }
        }
      } else {
        item.geometry.points.forEach((point) => {
          const x = item.position ? item.position.x + point.x : point.x;
          const y = item.position ? item.position.y + point.y : point.y;
          if (isNaN(minX) || x < minX) {
            minX = x;
          }
          if (isNaN(maxX) || x > maxX) {
            maxX = x;
          }
          if (isNaN(minY) || y < minY) {
            minY = y;
          }
          if (isNaN(maxY) || y > maxY) {
            maxY = y;
          }
        });
      }
    } else {
      console.warn("Item is not a PhysicalSpace. (rack or device??) Bounds calculation is not yet supported.", item);
    }
  });
  return {
    minX, maxX, minY, maxY,
    width: maxX - minX,
    length: maxY - minY,
    centerX: (minX + maxX) / 2,
    centerY: (minY + maxY) / 2,
  };
}

export type Network = Identifiable & {
  buildings: Building[];
};

export type Building = PhysicalSpace & {
  floors: Floor[];
  wallThickness: number;
};

export type Room = PhysicalSpace & {
  items: ItemPosition[];
  wallThickness: number;
  wallColor?: Color;
};

export type Floor = PhysicalSpace & {
  level: number;
  rooms: Room[];
}

export type CarryType = "data" | "power" | "both";

export type PortTypeDetails = {
  type: PortType;
  carries: CarryType;
  drawComponent: (props: FeatureProps) => React.JSX.Element;
}

export type FeatureTypeDetails = {
  type: FeatureType;
  drawComponent: (props: FeatureProps) => React.JSX.Element;
}

export type FeatureProps = {
  backgroundColor: Color;
}

export type PortSpecs = PortTypeDetails & {
  speeds: Array<PortSpeed>;
  poeOut?: PoEType;
  poeIn?: PoEType;
  wanCapable?: boolean;
  etherlighting?: boolean;
  label?: string;
}

export type Port = PortSpecs & {
  number: number;
  position: FeaturePosition;
  comboWith?: number
}

export type Feature = FeatureTypeDetails & {
  type: FeatureType;
  position: FeaturePosition;
}

export type ItemPosition = {
  itemId: Identifier; // a device or a rack
  roomId: Identifier;
  position: XYPosition;
  rotation: number;
}

export type DeviceRackPosition = {
  deviceId: Identifier;
  device?: Device;
  rackUnit: number;
  rail: Face;
}

export type Device = Identifiable & {
  definition: DeviceDefinition;
}

export type DeviceDefinition = {
  id: string;
  type: DeviceType;
  unifiId?: string;
  displayName: string;
  features: Array<Feature>;
  rackMount: boolean;
  rackUnits?: number;
  poePowerConsumptionWatts?: number;
  totalPoEPowerBudgetWatts?: number;
  peakPowerConsumption?: number;
  ports: Array<Port>;
  color: Color;
  borderColor: Color;
  cornerRadius?: number;
  dimensions: Dimensions;
}

export const rackUnitHeight = 44;

/** How big a device looks from the front or back, in millimeters. */
export function getFaceSize({dimensions, rackMount, rackUnits}: DeviceDefinition): {width: number; height: number} {
  if (rackMount && rackUnits) return {width: 442, height: rackUnits * rackUnitHeight};
  return {width: dimensions.width, height: dimensions.height ?? rackUnitHeight};
}

export type Link = Identifiable & {
  from: { deviceId: Identifier; portNumber: number };
  to: { deviceId: Identifier; portNumber: number };
  type?: "ethernet" | "fiber" | "console" | "power" | string;
  color?: Color;
  label?: string;
};

export const portTypes: Record<PortType, PortTypeDetails> = {
  "RJ45": {type: "RJ45", carries: "both", drawComponent: rj45({})},
  "SFP": {type: "SFP", carries: "data", drawComponent: sfp({})},
  "SFP+": {type: "SFP+", carries: "data", drawComponent: sfp({})},
  "SFP28": {type: "SFP28", carries: "data", drawComponent: sfp({})},
  "QSFP28": {type: "QSFP28", carries: "data", drawComponent: rectangularFeature({height: 11, width: 18.5, fillColor: "#DDDDDD", strokeColor: "#666666"})},
  "IEC-C14": {type: "IEC-C14", carries: "power", drawComponent: LockingC14Inlet},
  "IEC-C20": {type: "IEC-C20", carries: "power", drawComponent: rectangularFeature({height: 18, width: 32, fillColor: "#222222", strokeColor: "#444444"})},
  "NEMA-5-15R": {type: "NEMA-5-15R", carries: "power", drawComponent: nema515R({color: "#000000"})},
  "NEMA-5-20R": {type: "NEMA-5-20R", carries: "power", drawComponent: rectangularFeature({height: 25, width: 25, fillColor: "#000000", strokeColor: "#444444"})},
  "Unifi-SmartPower": {type: "Unifi-SmartPower", carries: "power", drawComponent: rectangularFeature({height: 20, width: 64, fillColor: "#444444", strokeColor: "#555555"})},
  "USB-A": {type: "USB-A", carries: "data", drawComponent: rectangularFeature({height: 8, width: 14, fillColor: "#444444", strokeColor: "#555555"})},
  "USB-B": {type: "USB-B", carries: "data", drawComponent: UsbB},
  "USB-C": {type: "USB-C", carries: "data", drawComponent: rectangularFeature({height: 2.5, width: 9, fillColor: "#444444", strokeColor: "#555555", cornerRadius: 1})},
  "DB9": {type: "DB9", carries: "data", drawComponent: Db9},
}

export const featureTypes: Record<FeatureType, FeatureTypeDetails> = {
  "LCM": {type: "LCM", drawComponent: rectangularFeature({height: 23, width: 23, fillColor: "#002255", strokeColor: "#AAAAAA"})},
  "Fan": {type: "Fan", drawComponent: unifiFan({})},
  "Visual": {type: "Visual", drawComponent: Blank},
  "HDDBay": {type: "HDDBay", drawComponent: HddBay},
  "SSDBay": {type: "SSDBay", drawComponent: SsdBay},
  "CRPS": {type: "CRPS", drawComponent: Crps},
  "FixedPowerCord": {type: "FixedPowerCord", drawComponent: fixedPowerCord({cordAnchorX: -30})},
}
