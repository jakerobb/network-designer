import {
  Color,
  Device,
  DeviceDefinition,
  DeviceRackPosition,
  Dimensions,
  Face,
  Geometry,
  Identifier,
  idMatches,
  PhysicalItem, rackUnitHeight, WithDimensions,
  XYPosition
} from "@/designer/types";
import {Inventory} from "@/designer/types/inventory";

export type RackArgs = {
  id: Identifier;
  label: string;
  notes?: string;
  hasBackRail: boolean;
  mountableDepth: number;
  bodyColor: Color;
  railColor: Color;
  textColor: Color
  rackUnits: number;
  railWidth: number;
  topHeight: number;
  bottomHeight: number;
  sideWidth: number;
  dimensions: Dimensions;
  devices: Array<DeviceRackPosition>;
}

export class Rack implements PhysicalItem {
  id: Identifier;
  label: string;
  notes?: string;
  hasBackRail: boolean;
  mountableDepth: number;
  bodyColor: Color;
  railColor: Color;
  textColor: Color
  rackUnits: number;
  railWidth: number;
  topHeight: number;
  bottomHeight: number;
  sideWidth: number;
  devices: Array<DeviceRackPosition>;
  geometry: Geometry;

  constructor({
                id,
                label,
                notes,
                hasBackRail,
                mountableDepth,
                bodyColor,
                railColor,
                textColor,
                rackUnits,
                railWidth,
                topHeight,
                bottomHeight,
                sideWidth,
                devices,
                dimensions,
              }: RackArgs) {
    this.id = id;
    this.label = label;
    this.notes = notes;
    this.hasBackRail = hasBackRail;
    this.mountableDepth = mountableDepth;
    this.bodyColor = bodyColor;
    this.railColor = railColor;
    this.textColor = textColor;
    this.rackUnits = rackUnits;
    this.railWidth = railWidth;
    this.topHeight = topHeight;
    this.bottomHeight = bottomHeight;
    this.sideWidth = sideWidth;
    this.geometry = { dimensions: dimensions };
    this.devices = devices;
  }

  clone(): Rack {
    return this.cloneWith({});
  }

  cloneWith(updates: Partial<Rack>): Rack {
    return new Rack({
      id: this.id,
      label: this.label,
      notes: this.notes,
      hasBackRail: this.hasBackRail,
      mountableDepth: this.mountableDepth,
      bodyColor: this.bodyColor,
      railColor: this.railColor,
      textColor: this.textColor,
      rackUnits: this.rackUnits,
      railWidth: this.railWidth,
      topHeight: this.topHeight,
      bottomHeight: this.bottomHeight,
      sideWidth: this.sideWidth,
      dimensions: (this.geometry as WithDimensions).dimensions,
      devices: this.devices,
      ...updates
    })
  }

  /** How tall the rack looks from the front or back, in millimeters. */
  getFaceHeight(): number {
    return this.topHeight + this.rackUnits * rackUnitHeight + this.bottomHeight;
  }

  getDevice(position: DeviceRackPosition, inventory: Inventory): (Device | undefined) {
    if (position.device) {
      return position.device;
    }
    return inventory.devices.find((device) => idMatches(position.deviceId, device.id));
  }

  addDevice(definition: DeviceDefinition, inventory: Inventory, rail: Face = "front", rackUnit: number = -1): [DeviceRackPosition | undefined, Rack] {
    if (!definition.rackMount) {
      throw new Error(`Attempted to add non-rack-mountable device ${definition.displayName} to rack.`);
    }

    if (definition.rackUnits === undefined) {
      // todo: make this impossible at the type level
      throw new Error(`Device definition ${definition.displayName} is missing rackUnits property, which is required to add it to a rack.`);
    }

    const newRack = this.cloneWith({
      devices: [...this.devices]
    });
    const [newDevice] = inventory.newDeviceFromDefinition(definition);
    if (rackUnit === -1) {
      for (let i = this.rackUnits; i > 0; i--) {
        const [device] = this.getDeviceAtPosition(rail, i, inventory);
        if (device !== undefined) {
          let positionString = `RU${i}`
          const existingDeviceRackUnits = device.definition.rackUnits || 1;
          if (existingDeviceRackUnits > 1) {
            positionString = `RU${i + 1 - existingDeviceRackUnits}-${i}`
            i -= (existingDeviceRackUnits - 1);
          }
          console.log(`${positionString} is occupied by ${device.definition.displayName} (${existingDeviceRackUnits}U)`);
        } else {
          console.log(`choosing RU${i}`);
          rackUnit = i;
          break;
        }
      }
      if (rackUnit < 1) {
        // we didn't find a spot
        return [undefined, this];
      }
    } else {
      // see if we're replacing something and if so, fail
      // todo look into replacing it. maybe show the user a list of unhomed devices?
      // or shifting it down in the rack
      const [existingDevice, existingPosition] = this.getDeviceAtPosition(rail, rackUnit, inventory);
      if (existingDevice !== undefined) {
        this.removeDevice(existingPosition!);
      }
    }

    const devicePosition: DeviceRackPosition = {
      device: newDevice,
      deviceId: newDevice.id,
      rackUnit: rackUnit,
      rail: rail,
    };
    newRack.devices.push(devicePosition);
    return [devicePosition, newRack];
  }

  getDeviceAtPosition(rail: Face, rackUnit: number, inventory: Inventory): [Device | undefined, DeviceRackPosition | undefined] {
    const devicePosition = this.devices.find((position) => {
      return position.rail === rail && position.rackUnit === rackUnit;
    });
    if (devicePosition === undefined) {
      return [undefined, undefined];
    }
    return [this.getDevice(devicePosition, inventory), devicePosition];
  }

  private removeDevice(existingPosition: DeviceRackPosition): Identifier {
    const index = this.devices.indexOf(existingPosition);
    if (index === -1) {
      console.warn("Attempted to remove a device that was not found in the rack.");
      throw new Error("Device position not found in rack.");
    }
    const [removed] = this.devices.splice(index, 1);
    return removed.deviceId;
  }
}
