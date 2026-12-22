import {DeviceDefinition, featureTypes, PortSpecs, portTypes} from "@/designer/types";
import {crps, unifiFan80} from "@/designer/catalog/unifi/common";
import {spreadFeatures} from "@/designer/ports/utils";


const sfpPlusPort: PortSpecs = {
  ...portTypes["SFP+"],
  speeds: [10000],
};

const tenGbEPort: PortSpecs = {
  ...portTypes["RJ45"],
  poeOut: "PoE++",
  speeds: [100, 1000, 2500, 5000, 10000],
};

const unifi_unasPro8: DeviceDefinition = {
  id: "unifi_unas-pro-8",
  type: "switch",
  unifiId: "usw-unas-pro-8",
  displayName: "UNAS Pro 8",
  dimensions: {
    width: 442,
    length: 480,
    height: 88,
  },
  ports: [
    {number: 1, position: {x: 24, y: 75, face: "back"}, ...tenGbEPort},
    {number: 2, position: {x: 41, y: 75, face: "back"}, ...sfpPlusPort},
    {number: 3, position: {x: 56, y: 75, face: "back"}, ...sfpPlusPort},
  ],
  features: [
    ...spreadFeatures({startIndex: 1, endIndex: 2, startX: 320, endX: 395, y: 65, face: "back", specs: crps}),
    ...spreadFeatures({startIndex: 1, endIndex: 2, startX: 137, endX: 228, y: 44, face: "back", specs: unifiFan80}),
    ...spreadFeatures({
      startIndex: 1,
      endIndex: 4,
      startX: 58,
      endX: 384,
      y: 24,
      face: "front",
      specs: featureTypes["HDDBay"]
    }),
    ...spreadFeatures({
      startIndex: 5,
      endIndex: 8,
      startX: 58,
      endX: 384,
      y: 60,
      face: "front",
      specs: featureTypes["HDDBay"]
    }),
    {position: {x: 45, y: 30, face: "back"}, ...featureTypes["SSDBay"]},
  ],
  rackMount: true,
  rackUnits: 2,
  color: "#dddddd",
  borderColor: "#cccccc"
};


export default unifi_unasPro8;
