import {DeviceDefinition, Feature, PortSpecs, portTypes} from "@/designer/types";
import {rectangularFeature} from "@/designer/rectangular-feature";
import Fan from "@/designer/catalog/cyberpower/fan";
import nema515R from "@/designer/ports/nema-5-15R";
import fixedPowerCord from "@/designer/features/fixed-power-cord";
import Grille from "@/designer/catalog/cyberpower/grille";

const nema515Receptacle: PortSpecs = {
  ...portTypes["NEMA-5-15R"],
  drawComponent: nema515R({color: "#fdfdfd"}),
  speeds: []
};

const usbPort: PortSpecs = {
  ...portTypes["USB-B"],
  speeds: []
}

const serialPort: PortSpecs = {
  ...portTypes["DB9"],
  speeds: []
}

const surgeProtectionPort: PortSpecs = {
  ...portTypes["RJ45"],
  speeds: [10, 100, 1000]
}

const lcm: Feature = {
  type: "LCM",
  drawComponent: rectangularFeature({height: 70, width: 70, fillColor: "#002255", strokeColor: "#444444"}),
  position: {
    x: 330,
    y: 44,
    face: "front",
    rotation: 90
  },
};

const fan: Feature = {
  type: "Fan",
  drawComponent: Fan,
  position: {
    x: 15,
    y: 1,
    face: "back",
  },
};

const grille: Feature = {
  type: "Visual",
  drawComponent: Grille,
  position: {
    x: 15,
    y: 15,
    face: "front",
  },
};

const cyberPower_cp1500pfcrm2u: DeviceDefinition = {
  id: "cyberPower_cp1500pfcrm2u",
  type: "ups",
  displayName: "CyberPower CP1500PFCRM2U",
  dimensions: {
    width: 442,
    length: 267,
    height: 88,
  },
  ports: [
    {number: 0, position: {x: 291, y: 20, face: "back", rotation: 180}, ...nema515Receptacle},
    {number: 0, position: {x: 319, y: 20, face: "back", rotation: 180}, ...nema515Receptacle},
    {number: 0, position: {x: 347, y: 20, face: "back", rotation: 180}, ...nema515Receptacle},
    {number: 0, position: {x: 403, y: 20, face: "back", rotation: 180}, ...nema515Receptacle},
    {number: 0, position: {x: 290, y: 69, face: "back"}, ...nema515Receptacle},
    {number: 0, position: {x: 318, y: 69, face: "back"}, ...nema515Receptacle},
    {number: 0, position: {x: 346, y: 69, face: "back"}, ...nema515Receptacle},
    {number: 0, position: {x: 402, y: 69, face: "back"}, ...nema515Receptacle},
    {number: 0, position: {x: 248, y: 73, face: "back"}, ...usbPort},
    {number: 0, position: {x: 224, y: 71, face: "back"}, ...serialPort},
    {number: 0, position: {x: 220, y: 18, face: "back"}, ...surgeProtectionPort, label: "Surge Protection In"},
    {number: 0, position: {x: 241, y: 18, face: "back"}, ...surgeProtectionPort, label: "Surge Protection Out"},
  ],
  features: [
    lcm,
    fan,
    grille,
    {type: "FixedPowerCord", position: {x: 120, y: 60, face: "back"}, drawComponent: fixedPowerCord({cordAnchorX: -130, grommetColor: "#666666", cordSize: 10})}
  ],
  rackMount: true,
  rackUnits: 2,
  color: "#444444",
  borderColor: "#111111",
  cornerRadius: 20,
};

export default cyberPower_cp1500pfcrm2u;
