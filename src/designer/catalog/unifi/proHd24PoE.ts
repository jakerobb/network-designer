import {DeviceDefinition, featureTypes, PortSpecs, portTypes} from "@/designer/types";
import {lockingC14Inlet, rpsInlet, unifiLcm} from "@/designer/catalog/unifi/common";
import {spreadFeatures, spreadPorts} from "@/designer/ports/utils";

const twoGbEPort: PortSpecs = { // well I'm not gonna call it twoPointFiveGbEPort, now am I? that's just obnoxious!
  ...portTypes["RJ45"],
  poeOut: "PoE++",
  speeds: [10, 100, 1000, 2500],
};

const tenGbEPort: PortSpecs = {
  ...portTypes["RJ45"],
  poeOut: "PoE++",
  speeds: [100, 1000, 2500, 5000, 10000],
};

const sfpPlusPort: PortSpecs = {
  ...portTypes["SFP+"],
  speeds: [10000, 1000],
};

const unifi_proHd24PoE: DeviceDefinition = {
  id: "unifi_usw-pro-hd-24-poe",
  type: "switch",
  unifiId: "usw-pro-hd-24-poe",
  displayName: "Pro HD 24 PoE",
  dimensions: {
    width: 442,
    length: 400,
    height: 44,
  },
  features: [
    unifiLcm,
    ...spreadFeatures({startIndex: 1, endIndex: 4, step: 1, startX: 110, endX: 251, y: 22, face: "back", specs: featureTypes.Fan}),
  ],
  ports: [
    ...spreadPorts({startIndex: 1, endIndex: 8, startX: 42, endX: 144, y: 28, face: "front", specs: twoGbEPort}),
    ...spreadPorts({startIndex: 9, endIndex: 16, startX: 160, endX: 262, y: 28, face: "front", specs: twoGbEPort}),
    ...spreadPorts({startIndex: 17, endIndex: 22, startX: 278, endX: 351, y: 28, face: "front", specs: twoGbEPort}),
    ...spreadPorts({startIndex: 23, endIndex: 24, startX: 365.72, endX: 380.5, y: 28, face: "front", specs: tenGbEPort}),
    {number: 25, position: {x: 397, y: 15, face: "front", rotation: 180}, ...sfpPlusPort},
    {number: 26, position: {x: 397, y: 28, face: "front"}, ...sfpPlusPort},
    {number: 27, position: {x: 414, y: 15, face: "front", rotation: 180}, ...sfpPlusPort},
    {number: 28, position: {x: 414, y: 28, face: "front"}, ...sfpPlusPort},
    rpsInlet,
    lockingC14Inlet
  ],
  rackMount: true,
  rackUnits: 1,
  totalPoEPowerBudgetWatts: 600,
  color: "#dddddd",
  borderColor: "#cccccc"
};

export default unifi_proHd24PoE;
