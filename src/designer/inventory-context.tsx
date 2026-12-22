import React, {createContext, ReactNode, useContext, useState} from "react";
import {Inventory} from "@/designer/types/inventory";
import {Rack} from "@/designer/types/rack";
import {v4 as uuid} from "uuid";
import {
  Building,
  DeviceDefinition,
  Face,
  Floor, ItemPosition,
  Network,
  Room,
  XYPosition
} from "@/designer/types";
import cyberPower_cp1500pfcrm2u from "@/designer/catalog/cyberpower/cp1500pfcrm2u";
import unifi_pduPro from "@/designer/catalog/unifi/pdu";
import unifi_unasPro8 from "@/designer/catalog/unifi/unasPro8";
import unifi_proAggregation from "@/designer/catalog/unifi/proAgg";
import unifi_proHd24PoE from "@/designer/catalog/unifi/proHd24PoE";
import unifi_proXg8PoE from "@/designer/catalog/unifi/proXg8PoE";

type InventoryContextType = {
  inventory: Inventory;
  setInventory: React.Dispatch<React.SetStateAction<Inventory>>;
};

export const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventory must be used within a InventoryProvider");
  }
  return context;
}

function feetToMm(feet: number): number {
  return feet * 12 * 25.4;
}

function feetToPoints(points: Array<[number, number]>): XYPosition[] {
  return points.map(([x, y]) => ({x: feetToMm(x), y: feetToMm(y)}));
}

function rectangle(width: number, length: number): Array<[number, number]> {
  return [[0, 0], [width, 0], [width, length], [0, length]];
}

// Positions and outlines are in feet; an outline is relative to its room's position.
function buildRoom(label: string, x: number, y: number, outline: Array<[number, number]>): Room {
  return {
    id: {
      type: "room",
      id: uuid()
    },
    label,
    geometry: {
      points: feetToPoints(outline),
      height: feetToMm(8),
    },
    position: {
      x: feetToMm(x),
      y: feetToMm(y),
    },
    wallThickness: 150,
    items: [],
  };
}

function buildFloor(label: string, level: number, rooms: Room[]): Floor {
  return {
    id: {
      type: "floor",
      id: uuid()
    },
    level,
    label,
    geometry: {
      dimensions: {
        height: feetToMm(8),
        width: feetToMm(44),
        length: feetToMm(30),
      },
    },
    position: {
      x: 0,
      y: 0,
    },
    rooms,
  };
}

export function buildInitialInventory(): Inventory {

  const rack = new Rack({
    id: {
      type: "rack",
      id: uuid(),
    },
    label: "Network Rack",
    railWidth: 25,
    railColor: "#999999",
    bodyColor: "#aaaaaa",
    textColor: "#000000",
    dimensions: {
      width: 600,
      length: 600,
      height: 600,
    },
    hasBackRail: true,
    mountableDepth: 460,
    rackUnits: 12,
    sideWidth: 40,
    bottomHeight: 30,
    topHeight: 30,
    devices: [],
  });

  // An invented house: an L-shaped, two-story example for people to explore.
  const garage = buildRoom("Garage", 32, 0, rectangle(12, 12));
  const utilityRoom = buildRoom("Utility Room", 32, 12, rectangle(12, 8));
  const greatRoom = buildRoom("Great Room", 0, 0, rectangle(18, 16));
  const kitchen = buildRoom("Kitchen", 18, 0, rectangle(14, 16));
  const diningRoom = buildRoom("Dining Room", 0, 16, rectangle(14, 14));
  const sunroom = buildRoom("Sunroom", 14, 16, [[0, 0], [18, 0], [18, 4], [16, 4], [16, 14], [0, 14]]);

  const mainBedroom = buildRoom("Main Bedroom", 0, 0, rectangle(16, 14));
  const library = buildRoom("Library", 0, 14, rectangle(16, 16));
  const bathroom = buildRoom("Bathroom", 16, 0, rectangle(10, 10));
  const landing = buildRoom("Landing", 16, 10, rectangle(10, 10));
  const guestRoom = buildRoom("Guest Room", 26, 0, rectangle(18, 20));
  const office = buildRoom("Office", 16, 20, rectangle(14, 10));

  const upstairs = buildFloor("Upstairs", 2, [mainBedroom, library, bathroom, landing, guestRoom, office]);
  const downstairs = buildFloor("Downstairs", 1, [garage, utilityRoom, greatRoom, kitchen, diningRoom, sunroom]);

  const building: Building = {
    id: {
      type: "building",
      id: uuid()
    },
    label: "Example House",
    geometry: {
      points: feetToPoints([[0, 0], [44, 0], [44, 20], [30, 20], [30, 30], [0, 30]]),
      height: feetToMm(20),
    },
    position: {
      x: 0,
      y: 0,
    },
    wallThickness: 150,
    floors: [upstairs, downstairs],
  };
  const network: Network = {
    id: {
      type: "network",
      id: uuid()
    },
    label: "My Network",
    buildings: [building],
  };
  const inventory = new Inventory({
    racks: [rack],
    networks: [network],
    buildings: [building],
    floors: [upstairs, downstairs],
    rooms: [...upstairs.rooms, ...downstairs.rooms],
  });

  if (rack.devices.some(d => d !== null)) {
    return inventory;
  }

  const positions: Array<[DeviceDefinition, number, Face]> = [
    [cyberPower_cp1500pfcrm2u, 2, "front"],
    [unifi_pduPro, 4, "front"],
    [unifi_unasPro8, 6, "front"],
    [unifi_proAggregation, 11, "front"],
    [unifi_proHd24PoE, 12, "front"],
  ];

  for (const [def, rackUnit, face] of positions) {
    const [device] = inventory.newDeviceFromDefinition(def);

    rack.devices.push({
      deviceId: device.id,
      rail: face,
      device,
      rackUnit: rackUnit,
    });
  }

  const rackPostition: ItemPosition = {
    itemId: rack.id,
    roomId: utilityRoom.id,
    position: {
      x: 0,
      y: feetToMm(3),
    },
    rotation: 0,
  }

  utilityRoom.items.push(rackPostition);

  const [officeSwitch] = inventory.newDeviceFromDefinition(unifi_proXg8PoE);
  const officeSwitchPosition: ItemPosition = {
    itemId: officeSwitch.id,
    roomId: office.id,
    position: {
      x: feetToMm(6),
      y: feetToMm(1.5),
    },
    rotation: 0,
  }
  office.items.push(officeSwitchPosition);

  return inventory;
}

export function InventoryProvider({children}: { children: ReactNode }) {

  const [inventory, setInventory] = useState<Inventory>(buildInitialInventory());

  return (
    <InventoryContext.Provider value={{inventory, setInventory}}>
      {children}
    </InventoryContext.Provider>
  );
}
