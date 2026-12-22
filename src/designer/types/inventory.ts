import {Rack} from "@/designer/types/rack";
import {
  Building,
  Device,
  DeviceDefinition,
  Floor,
  Geometry,
  Identifiable,
  Identifier,
  idMatches,
  ItemPosition,
  Link,
  Network,
  Room,
  XYPosition
} from "@/designer/types";
import {v4 as uuid} from "uuid";
import catalog from "@/designer/catalog";

export class Inventory {
  catalog: Array<DeviceDefinition>
  networks: Array<Network> = [];
  buildings: Array<Building> = [];
  floors: Array<Floor> = [];
  rooms: Array<Room> = [];
  racks: Array<Rack> = [];
  devices: Array<Device> = [];
  links: Array<Link> = [];

  constructor({
                thisCatalog = catalog,
                networks = [],
                buildings = [],
                floors = [],
                rooms = [],
                racks = [],
                devices = [],
                links = []
              }: {
    thisCatalog?: Array<DeviceDefinition>,
    networks?: Array<Network>,
    buildings?: Array<Building>,
    floors?: Array<Floor>,
    rooms?: Array<Room>,
    racks?: Array<Rack>,
    devices?: Array<Device>,
    links?: Array<Link>
  }) {
    this.catalog = thisCatalog;
    this.networks = networks;
    this.buildings = buildings;
    this.floors = floors;
    this.rooms = rooms;
    this.racks = racks;
    this.devices = devices;
    this.links = links;
  }

  clone(): Inventory {
    return new Inventory(
      {
        thisCatalog: [...this.catalog],
        networks: [...this.networks],
        buildings: [...this.buildings],
        floors: [...this.floors],
        rooms: [...this.rooms],
        racks: [...this.racks],
        devices: [...this.devices],
        links: [...this.links]
      },
    )
  }

  newDeviceFromDefinition(definition: DeviceDefinition): [Device, Inventory] {
    const device: Device = {
      id: {
        type: "device",
        id: uuid(),
      },
      label: definition.displayName,
      definition,
    };

    const newInventory = this.clone();
    newInventory.devices.push(device);
    this.devices.push(device);
    return [device, newInventory];
  }

  getItem(identifier: Identifier | undefined): (Identifiable | undefined) {
    if (identifier === undefined) {
      return undefined;
    }
    switch (identifier.type) {
      case "network":
        return this.networks.find((network: Network) => idMatches(network.id, identifier));
      case "building":
        return this.buildings.find((building: Building) => idMatches(building.id, identifier));
      case "floor":
        return this.floors.find((floor: Floor) => idMatches(floor.id, identifier));
      case "room":
        return this.rooms.find((room: Room) => idMatches(room.id, identifier));
      case "rack":
        return this.racks.find((rack: Rack) => idMatches(rack.id, identifier));
      case "device":
        return this.devices.find((device: Device) => idMatches(device.id, identifier));
      case "link":
        return this.links.find((link: Link) => idMatches(link.id, identifier));
    }
  }

  updateItemPosition(id: Identifier, newPosition: XYPosition): Inventory {
    const newInventory = this.clone();
    switch (id.type) {
      case "network":
        throw new Error("Networks do not have positions and cannot be moved.");
      case "building":
        const building = this.getItem(id) as Building;
        building.position = newPosition;
        this.buildings = this.buildings.map(b => idMatches(b.id, id) ? building : b);
        newInventory.replaceBuilding(building);
        break;
      case "floor":
        const floor = this.getItem(id) as Floor;
        floor.position = newPosition;
        this.floors = this.floors.map(b => idMatches(b.id, id) ? floor : b);
        newInventory.replaceFloor(floor);
        break;
      case "room":
        const room = this.getItem(id) as Room;
        room.position = newPosition;
        this.rooms = this.rooms.map(b => idMatches(b.id, id) ? room : b);
        newInventory.replaceRoom(room);
        break;
      case "rack":
      case "device":
        const parentRoom = newInventory.rooms.find(r => r.items.some(ip => idMatches(ip.itemId, id)));
        if (!parentRoom) {
          throw new Error(`No room found in inventory that contains an item with id ${JSON.stringify(id)}.`);
        }
        const oldPosition = parentRoom.items.find(ip => idMatches(ip.itemId, id));
        if (!oldPosition) {
          throw new Error(`Position for item with id ${JSON.stringify(id)} not found in room`);
        }
        const newItemPosition: ItemPosition = {
          itemId: id,
          position: newPosition,
          roomId: oldPosition.roomId,
          rotation: oldPosition.rotation,
        }
        console.log("old position:", oldPosition);
        console.log("new position:", newItemPosition);
        parentRoom.items = parentRoom.items.filter(ip => !idMatches(ip.itemId, id));
        parentRoom.items.push(newItemPosition);
        newInventory.replaceRoom(parentRoom);
        break;
      case "link":
        throw new Error("Moving links is not (yet?) supported");
    }

    return newInventory;
  }

  updateItemGeometry(id: Identifier, newGeometry: Geometry): Inventory {
    const newInventory = this.clone();
    switch (id.type) {
      case "rack":
      case "device":
      case "network":
      case "link":
        throw new Error(`Objects of type ${id.type} do not have geometry and cannot be resized.`);
      case "building":
        const building = this.getItem(id) as Building;
        building.geometry = newGeometry;
        this.buildings = this.buildings.map(b => idMatches(b.id, id) ? building : b);
        newInventory.replaceBuilding(building);
        break;
      case "floor":
        const floor = this.getItem(id) as Floor;
        floor.geometry = newGeometry;
        this.floors = this.floors.map(b => idMatches(b.id, id) ? floor : b);
        newInventory.replaceFloor(floor);
        break;
      case "room":
        const room = this.getItem(id) as Room;
        room.geometry = newGeometry;
        this.rooms = this.rooms.map(b => idMatches(b.id, id) ? room : b);
        newInventory.replaceRoom(room);
        break;
    }
    return newInventory;
  }

  private replaceBuilding(building: Building) {
    // console.log("replaceBuilding", building);
    this.buildings = this.buildings.map(b => idMatches(b.id, building.id) ? building : b);
  }

  private replaceFloor(floor: Floor) {
    // console.log("replaceFloor", floor);
    this.floors = this.floors.map(f => idMatches(f.id, floor.id) ? floor : f);
    const building = this.buildings.find(b => b.floors.some(f => idMatches(f.id, floor.id)));
    if (building) {
      // console.log("found parent building", building);
      const newBuilding = {...building};
      newBuilding.floors = newBuilding.floors.map(f => idMatches(f.id, floor.id) ? floor : f);
      this.replaceBuilding(newBuilding);
    }
  }

  private replaceRoom(room: Room) {
    // console.log("replaceRoom", room);
    this.rooms = this.rooms.map(r => idMatches(r.id, room.id) ? room : r);
    const floor = this.floors.find(f => f.rooms.some(r => idMatches(r.id, room.id)));
    if (floor) {
      // console.log("found parent floor", floor);
      const newFloor = {...floor};
      newFloor.rooms = newFloor.rooms.map(r => idMatches(r.id, room.id) ? room : r);
      this.replaceFloor(newFloor);
    }
  }

  getItemPosition(id: Identifier) {
    const room = this.rooms.find(r => r.items.some(ip => idMatches(ip.itemId, id)));
    if (!room) {
      throw new Error(`No room found in inventory that contains an item with id ${JSON.stringify(id)}.`);
    }
    const itemPosition = room.items.find(ip => idMatches(ip.itemId, id));
    if (!itemPosition) {
      throw new Error(`Position for item with id ${JSON.stringify(id)} not found in room`);
    }
    return itemPosition;
  }
}
