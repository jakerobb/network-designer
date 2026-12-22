import React, {createContext, ReactNode, useContext, useState} from "react";
import {Identifier} from "@/designer/types";

type FloorContextType = {
  floorId: Identifier | undefined;
  setFloorId: React.Dispatch<React.SetStateAction<Identifier | undefined>>;
  floorIds: Identifier[];
  setFloorIds: React.Dispatch<React.SetStateAction<Identifier[]>>;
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
  const [floorId, setFloorId] = useState<Identifier | undefined>(undefined);
  const [floorIds, setFloorIds] = useState<Identifier[]>([]);

  return (
    <FloorContext.Provider value={{floorId, setFloorId, floorIds, setFloorIds}}>
      {children}
    </FloorContext.Provider>
  );
}
