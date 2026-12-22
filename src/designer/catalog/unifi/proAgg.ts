import {
  DeviceDefinition,
  featureTypes,
  PortSpecs,
  portTypes
} from "@/designer/types";
import {unifiLcm, rpsInlet, lockingC14Inlet} from "@/designer/catalog/unifi/common";
import {spreadPorts, spreadFeatures} from "@/designer/ports/utils";


const sfpPlusPort: PortSpecs = {
  ...portTypes["SFP+"],
  speeds: [1000, 10000],
};

const sfp28Port: PortSpecs = {
  ...portTypes["SFP28"],
  speeds: [1000, 10000, 25000],
};

const unifi_proAggregation: DeviceDefinition = {
  id: "unifi_pro-aggregation",
  type: "switch",
  unifiId: "usw-pro-aggregation",
  displayName: "Hi-Capacity Aggregation",
  dimensions: {
    width: 442,
    length: 325,
    height: 44,
  },
  ports: [
    ...spreadPorts({startIndex: 1, endIndex: 27, step: 2, startX: 181, endX: 379, y: 15, face: "front", rotation: 180, specs: sfpPlusPort}),
    ...spreadPorts({startIndex: 2, endIndex: 28, step: 2, startX: 181, endX: 379, y: 28, face: "front", specs: sfpPlusPort}),
    {number: 29, position: {x: 397, y: 15, face: "front", rotation: 180}, ...sfp28Port},
    {number: 30, position: {x: 397, y: 28, face: "front"}, ...sfp28Port},
    {number: 31, position: {x: 414, y: 15, face: "front", rotation: 180}, ...sfp28Port},
    {number: 32, position: {x: 414, y: 28, face: "front"}, ...sfp28Port},
    rpsInlet,
    lockingC14Inlet,
  ],
  features: [
    unifiLcm,
    ...spreadFeatures({ startIndex: 1, endIndex: 4, step: 1, startX: 157, endX: 298, y: 21, face: "back", specs: featureTypes.Fan}),
  ],
  rackMount: true,
  rackUnits: 1,
  color: "#dddddd",
  borderColor: "#cccccc"
};


export default unifi_proAggregation;
