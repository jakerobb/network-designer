import {expect, it} from "vitest";

it("leaves no Konva on the window, for another app's copy to complain about", async () => {
  await import("@/designer");
  expect(globalThis).not.toHaveProperty("Konva");
});
