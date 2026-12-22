import {Feature, featureTypes, Port, portTypes} from "@/designer/types";
import unifiFan from "@/designer/catalog/unifi/unifi-fan";

export const unifiLcm: Feature = {
  ...featureTypes["LCM"],
  position: {
    x: 16,
    y: 22,
    face: "front",
  },
};

export const lockingC14Inlet: Port = {
  ...portTypes["IEC-C14"],
  number: NaN,
  speeds: [],
  position: {
    x: 394,
    y: 26,
    face: "back",
  },
}

export const rpsInlet: Port = {
  ...portTypes["Unifi-SmartPower"],
  number: NaN,
  speeds: [],
  position: {
    x: 49,
    y: 28,
    face: "back",
  },
}

export const crps: Feature = {
  ...featureTypes["CRPS"],
  position: {
    x: 349,
    y: 28,
    face: "back",
  },
}

export const unifiFan40: Feature = {
  type: "Fan",
  drawComponent: unifiFan({size: 40}),
  position: {
    x: 100,
    y: 1,
    face: "back",
  },
};

export const unifiFan80: Feature = {
  type: "Fan",
  drawComponent: unifiFan({size: 80}),
  position: {
    x: 100,
    y: 1,
    face: "back",
  },
};
