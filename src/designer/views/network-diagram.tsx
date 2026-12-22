import React from "react";
import {Network} from "@/designer/types";
import BuildingDiagram from "@/designer/views/building-diagram";

type Props = {
  network: Network;
}

export default function NetworkDiagram({network}: Props) {
  return (
    <>
      {network.buildings.map((building, i) => (
          <BuildingDiagram key={i} building={building}/>
        ))}
    </>
  );

}
