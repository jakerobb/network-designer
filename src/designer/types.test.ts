import {expect, it} from "vitest";
import {buildInitialInventory} from "./inventory-context";
import {getFaceSize} from "./types";

const definitions = buildInitialInventory().devices.map((device) => device.definition);

it.each(definitions)("fits the ports of the $displayName on its front and back", (definition) => {
  const {width, height} = getFaceSize(definition);
  for (const {position} of definition.ports) {
    expect(position.x).toBeGreaterThan(0);
    expect(position.x).toBeLessThan(width);
    expect(position.y).toBeGreaterThan(0);
    expect(position.y).toBeLessThan(height);
  }
});

it("draws a device that isn't rack-mounted at its own size", () => {
  const definition = definitions.find(({displayName}) => displayName === "Pro XG 8 PoE")!;
  expect(getFaceSize(definition)).toEqual({width: 210.4, height: 43.7});
});
