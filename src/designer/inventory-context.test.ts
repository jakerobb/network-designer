import {expect, it} from "vitest";
import {buildInitialInventory} from "./inventory-context";
import type {XYPosition} from "./types";

function area(points: XYPosition[]): number {
  return Math.abs(points.reduce((sum, a, i) => {
    const b = points[(i + 1) % points.length];
    return sum + a.x * b.y - b.x * a.y;
  }, 0)) / 2;
}

const inventory = buildInitialInventory();

it("fills each floor of the example house with rooms", () => {
  const [building] = inventory.buildings;
  expect(building.floors).toHaveLength(2);
  for (const floor of building.floors) {
    const rooms = floor.rooms.reduce((sum, room) => sum + area(room.geometry.points!), 0);
    expect(rooms / area(building.geometry.points!)).toBeCloseTo(1, 9);
  }
});

it("gives everything its own id", () => {
  const items = [...inventory.networks, ...inventory.buildings, ...inventory.floors, ...inventory.rooms, ...inventory.racks, ...inventory.devices];
  expect(new Set(items.map((item) => item.id.id)).size).toBe(items.length);
});

it("fits the rack's devices in separate units", () => {
  const [rack] = inventory.racks;
  const used = rack.devices.map((position) => position.rackUnit);
  expect(new Set(used).size).toBe(used.length);
  expect(Math.min(...used)).toBeGreaterThanOrEqual(1);
  expect(Math.max(...used)).toBeLessThanOrEqual(rack.rackUnits);
});

it("puts every item in a room that lists it", () => {
  const placed = inventory.rooms.flatMap((room) => room.items);
  expect(placed).toHaveLength(2);
  for (const item of placed) expect(inventory.getItem(item.itemId)).toBeDefined();
});
