import {DeviceDefinition, featureTypes, PortSpecs, portTypes} from "@/designer/types";
import {unifiLcm} from "@/designer/catalog/unifi/common";
import nema515R from "@/designer/ports/nema-5-15R";
import {spreadPorts} from "@/designer/ports/utils";


const usbCPort: PortSpecs = {
  ...portTypes["USB-C"],
  carries: "power",
  speeds: []
};

const nema515Receptacle: PortSpecs = {
  ...portTypes["NEMA-5-15R"],
  drawComponent: nema515R({color: "#444444"}),
  speeds: [],
};

const managementPort: PortSpecs = {
  ...portTypes["RJ45"],
  speeds: [100],
  label: "Management"
}

const wan1OutPort: PortSpecs = {
  ...portTypes["RJ45"],
  speeds: [1000],
  label: "WAN1 Out"
}

const wan2OutPort: PortSpecs = {
  ...portTypes["RJ45"],
  speeds: [1000],
  label: "WAN2 Out"
}

const wanInPort: PortSpecs = {
  ...portTypes["RJ45"],
  speeds: [1000],
  label: "WAN In"
}

const unifi_pduPro: DeviceDefinition = {
  id: "unifi_power-tech-power-distribution",
  type: "pdu",
  unifiId: "power-tech-power-distribution",
  displayName: "Power Distribution Pro",
  dimensions: {
    width: 442,
    length: 88,
    height: 88,
  },
  ports: [
    {number: 1, position: {x: 15, y: 14, face: "front", rotation: 90}, ...usbCPort},
    {number: 2, position: {x: 15, y: 32, face: "front", rotation: 90}, ...usbCPort},
    {number: 3, position: {x: 27, y: 14, face: "front", rotation: 90}, ...usbCPort},
    {number: 4, position: {x: 27, y: 32, face: "front", rotation: 90}, ...usbCPort},
    ...spreadPorts({startIndex: 5, endIndex: 16, startX: 64, endX: 362, y: 24, rotation: 270, face: "front", specs: nema515Receptacle}),
    ...spreadPorts({startIndex: 17, endIndex: 20, startX: 77, endX: 348, y: 67, face: "front", specs: nema515Receptacle}),
    {number: 21, position: {x: 385, y: 75, face: "front"}, ...managementPort},
    {number: 22, position: {x: 408, y: 62, face: "front"}, ...wan1OutPort},
    {number: 23, position: {x: 408, y: 76, face: "front"}, ...wan2OutPort},
    {number: 24, position: {x: 55, y: 75, face: "back"}, ...wanInPort},

  ],
  features: [
    {...unifiLcm, position: {...unifiLcm.position, y: 67}},
    {...featureTypes["FixedPowerCord"], position: {x: 18, y: 60, face: "back"}}
  ],
  rackMount: true,
  rackUnits: 2,
  color: "#dddddd",
  borderColor: "#cccccc"
};

export default unifi_pduPro;
