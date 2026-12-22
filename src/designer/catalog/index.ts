import unifiSwitches from "@/designer/catalog/unifi";
import {DeviceDefinition} from "@/designer/types";

const catalog: Array<DeviceDefinition> = [
  ...unifiSwitches
]

export default catalog;
