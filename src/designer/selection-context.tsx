import React, {createContext, ReactNode, useContext, useState} from "react";
import {Identifier, idMatches} from "@/designer/types";

type SelectionContextType = {
  selection: Identifier | undefined;
  hover: Identifier | undefined;
  setSelection: React.Dispatch<React.SetStateAction<Identifier | undefined>>;
  setHover: React.Dispatch<React.SetStateAction<Identifier | undefined>>;
  unsetHover: (item: Identifier | undefined) => void;
  renderOrder: (a: Identifier, b: Identifier) => number;
};

export const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

export function renderOrderFor(selection: Identifier | undefined, hover: Identifier | undefined) {
  return (a: Identifier, b: Identifier) => {
    const aPriority = idMatches(a, selection) ? 2 : (idMatches(a, hover) ? 1 : 0);
    const bPriority = idMatches(b, selection) ? 2 : (idMatches(b, hover) ? 1 : 0);
    return aPriority - bPriority;
  };
}


export function useSelection() {
  const context = useContext(SelectionContext);
  if (!context) {
    throw new Error("useSelection must be used within a SelectionProvider");
  }
  return context;
}

export function SelectionProvider({children}: { children: ReactNode }) {
  const [selection, setSelection] = useState<Identifier | undefined>(undefined);
  const [hover, setHover] = useState<Identifier | undefined>(undefined);

  function unsetHover(id: Identifier | undefined) {
    if (hover && id === hover) {
      setHover(undefined);
    }
  }

  const renderOrder = renderOrderFor(selection, hover);

  return (
    <SelectionContext.Provider value={{selection, setSelection, hover, setHover, unsetHover, renderOrder}}>
      {children}
    </SelectionContext.Provider>
  );
}
