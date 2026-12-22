import {expect, it} from "vitest";
import {findFloorOf, floorsFromTop, getShownFloor} from "./floors";
import {buildInitialInventory} from "./inventory-context";
import {Building} from "./types";

const {buildings: [house], floors, racks, rooms} = buildInitialInventory();

function withLevels(...levels: number[]): Building {
  return {...house, floors: levels.map((level) => ({...house.floors[0], id: {type: "floor", id: `${level}`}, level}))};
}

it("lists floors from the top down", () => {
  expect(floorsFromTop(withLevels(1, 3, -1, 2)).map(({level}) => level)).toEqual([3, 2, 1, -1]);
});

it("starts on the ground floor", () => {
  expect(getShownFloor(house, undefined)?.label).toBe("Downstairs");
  expect(getShownFloor(withLevels(2, -1, 1), undefined)?.level).toBe(1);
  expect(getShownFloor(withLevels(4, 3), undefined)?.level).toBe(3);
});

it("shows the chosen floor, unless it's in another building", () => {
  expect(getShownFloor(withLevels(1, 2), {type: "floor", id: "2"})?.level).toBe(2);
  expect(getShownFloor(withLevels(1, 2), {type: "floor", id: "elsewhere"})?.level).toBe(1);
});

it("finds the floor of rooms, racks and the devices in them", () => {
  const floorOf = (id: Parameters<typeof findFloorOf>[2]) => findFloorOf(floors, racks, id)?.label;
  expect(floorOf(rooms.find(({label}) => label === "Office")!.id)).toBe("Upstairs");
  expect(floorOf(racks[0].id)).toBe("Downstairs");
  expect(floorOf(racks[0].devices[0].deviceId)).toBe("Downstairs");
  expect(floorOf(house.id)).toBeUndefined();
});
