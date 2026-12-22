import Konva from "konva";

// Konva puts itself on the window, for browser tools, and complains if another copy is already there. Every app on the
// site is built separately and brings its own copy, which it never looks for on the window, so take this one off.
const page = globalThis as {Konva?: unknown};
if (page.Konva === Konva) delete page.Konva;
