import {spreadPorts} from "@/designer/ports/utils";
import {DeviceDefinition, PortSpecs, portTypes} from "@/designer/types";

const tenGbEPort: PortSpecs = {
  ...portTypes["RJ45"],
  poeOut: "PoE++",
  speeds: [100, 1000, 2500, 5000, 10000],
};

const sfpPlusPort: PortSpecs = {
  ...portTypes["SFP+"],
  speeds: [10000, 1000],
};

const unifi_proXg8PoE: DeviceDefinition = {
  id: "unifi_usw-pro-xg-8-poe",
  type: "switch",
  unifiId: "usw-pro-xg-8-poe",
  displayName: "Pro XG 8 PoE",
  dimensions: {
    width: 210.4,
    length: 173.8,
    height: 43.7,
  },
  features: [
  ],
  ports: [
    ...spreadPorts({startIndex: 1, endIndex: 8, startX: 22, endX: 140, y: 26, face: "front", specs: tenGbEPort}),
    {number: 9, position: {x: 170, y: 28, face: "front"}, ...sfpPlusPort},
    {number: 10, position: {x: 195, y: 28, face: "front"}, ...sfpPlusPort},
  ],

  rackMount: false,
  totalPoEPowerBudgetWatts: 600,
  color: "#dddddd",
  borderColor: "#cccccc"

}

export default unifi_proXg8PoE;
