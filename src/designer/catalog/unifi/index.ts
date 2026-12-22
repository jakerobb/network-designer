import unifi_proHd24PoE from "@/designer/catalog/unifi/proHd24PoE";
import unifi_proAggregation from "@/designer/catalog/unifi/proAgg";
import {DeviceDefinition} from "@/designer/types";

const baseUnifiRackmountSwitch: Pick<DeviceDefinition, 'type' | 'rackMount' | 'rackUnits' | 'color' | 'borderColor'> = {
  type: "switch",
  rackMount: true,
  rackUnits: 1,
  color: "#dddddd",
  borderColor: "#cccccc",
}

const unifiSwitches: Array<DeviceDefinition> = [
  unifi_proHd24PoE,
  unifi_proAggregation,
  {id: "unifi_usw-flex", unifiId: "usw-flex", displayName: "Flex", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-flex-xg", unifiId: "usw-flex-xg", displayName: "Flex XG", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-16-poe", unifiId: "usw-16-poe", displayName: "Switch 16 PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-24-poe", unifiId: "usw-24-poe", displayName: "Switch 24 PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-48-poe", unifiId: "usw-48-poe", displayName: "Switch 48 PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-24-250w-poe", unifiId: "usw-24-250w-poe", displayName: "Switch 24 250W PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-48-500w-poe", unifiId: "usw-48-500w-poe", displayName: "Switch 48 500W PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-pro-24-poe", unifiId: "usw-pro-24-poe", displayName: "Pro 24 PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-pro-max-24-poe", unifiId: "usw-pro-max-24-poe", displayName: "Pro Max 24 PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-pro-xg-24-poe", unifiId: "usw-pro-xg-24-poe", displayName: "Pro XG 24 PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-pro-48-poe", unifiId: "usw-pro-48-poe", displayName: "Pro 48 PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-pro-max-48-poe", unifiId: "usw-pro-max-48-poe", displayName: "Pro Max 48 PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-pro-xg-48-poe", unifiId: "usw-pro-xg-48-poe", displayName: "Pro XG 48 PoE", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
  {id: "unifi_usw-aggregation", unifiId: "usw-aggregation", displayName: "Aggregation", ports: [], features: [], dimensions: { width: 442, length: 400, height: 44 }, ...baseUnifiRackmountSwitch},
]

export default unifiSwitches;
