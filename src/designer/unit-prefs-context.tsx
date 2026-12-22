import React, {createContext, ReactNode, useContext, useState} from "react";

type UnitPreferenceContextType = {
  useImperial: boolean;
  setUseImperial: React.Dispatch<React.SetStateAction<boolean>>;
};

export const UnitPreferenceContext = createContext<UnitPreferenceContextType | undefined>(undefined);

export function useUnitPreference() {
  const context = useContext(UnitPreferenceContext);
  if (!context) {
    throw new Error("useUnitPreference must be used within a UnitPreferenceProvider");
  }
  return context;
}

export function UnitPreferenceProvider({children}: { children: ReactNode }) {
  const [useImperial, setUseImperial] = useState(false);

  return (
    <UnitPreferenceContext.Provider value={{useImperial, setUseImperial}}>
      {children}
    </UnitPreferenceContext.Provider>
  );
}
