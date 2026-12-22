import React, {createContext, ReactNode, useContext, useEffect, useState} from "react";
import {findFloorOf} from "@/designer/floors";
import {useInventory} from "@/designer/inventory-context";
import {useSelection} from "@/designer/selection-context";
import {Identifier} from "@/designer/types";
import {useViewScope} from "@/designer/view-scope-context";

type FloorContextType = {
  /** The floor that was shown last, if any. It may be in another building: see getShownFloor. */
  floorId: Identifier | undefined;
  showFloor: (floorId: Identifier) => void;
};

export const FloorContext = createContext<FloorContextType | undefined>(undefined);

export function useFloor() {
  const context = useContext(FloorContext);
  if (!context) {
    throw new Error("useFloor must be used within a FloorProvider");
  }
  return context;
}

export function FloorProvider({children}: { children: ReactNode }) {
  const {inventory} = useInventory();
  const {selection, setSelection, setHover} = useSelection();
  const {viewScope} = useViewScope();
  const [floorId, setFloorId] = useState<Identifier | undefined>(undefined);

  // Leaving a room, rack or device goes back to the floor that it's on, however it was opened.
  useEffect(() => {
    const floor = findFloorOf(inventory.floors, inventory.racks, viewScope);
    if (floor) {
      setFloorId(floor.id);
    }
  }, [inventory, viewScope]);

  function showFloor(newFloorId: Identifier) {
    setFloorId(newFloorId);
    setHover(undefined);
    // Anything smaller than a building is on the floor that's no longer shown.
    if (selection?.type !== "building") {
      setSelection(undefined);
    }
  }

  return (
    <FloorContext.Provider value={{floorId, showFloor}}>
      {children}
    </FloorContext.Provider>
  );
}
