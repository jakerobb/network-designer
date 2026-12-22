// What the page around the app calls. See "How a page uses it" in the README.
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";

// Filled in by vite.config.ts. The development server adds styles to the page itself.
const stylesheet = "__STYLESHEET__";

function loadStylesheet(): Promise<void> {
  if (import.meta.env.DEV) return Promise.resolve();
  const href = new URL(stylesheet, import.meta.url).href;
  if ([...document.styleSheets].some((sheet) => sheet.href === href)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.onload = () => resolve();
    link.onerror = () => {
      link.remove();
      reject(new Error(`Could not load ${href}`));
    };
    document.head.append(link);
  });
}

/** Draws the designer inside `element`. Resolves, once it's there, to a function that removes it. */
export async function mount(element: HTMLElement): Promise<() => void> {
  const [{default: NetworkDesigner}] = await Promise.all([import("@/designer"), loadStylesheet()]);
  const root = createRoot(element);
  root.render(<StrictMode><NetworkDesigner/></StrictMode>);
  return () => root.unmount();
}
