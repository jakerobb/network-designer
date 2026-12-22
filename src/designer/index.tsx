import "@/shared/konva-global";
import styles from "./style.module.css";
import React, {SyntheticEvent} from "react";
import catalog from "@/designer/catalog/";
import {DeviceDefinition} from "@/designer/types";
import {InventoryProvider} from "@/designer/inventory-context";
import {ViewScopeProvider} from "@/designer/view-scope-context";
import {SelectionProvider} from "@/designer/selection-context";
import View from "@/designer/views/view";
import Sidebar from "@/designer/sidebar";
import {UnitPreferenceProvider} from "@/designer/unit-prefs-context";
import {FloorProvider} from "@/designer/floor-context";

export default function NetworkDesigner() {
  const baseUrls = {
    store: "https://store.ui.com/us/en/category/all-switching/products/",
    techSpecs: "https://techspecs.ui.com/unifi/switching/"
  }

  function selectDevice(e: SyntheticEvent<HTMLSelectElement, Event>) {
    addToRack(e.currentTarget.value);
    e.currentTarget.value = "";
  }

  function addToRack(deviceDefinitionId: string) {
    const definition = catalog.find((value: DeviceDefinition) => value.id === deviceDefinitionId);
    if (!definition) {
      // todo: user-facing error message?
      console.log(`selected device not found for ${deviceDefinitionId}. this should never happen!`, definition);
      return;
    }
    // todo
    // const [newPosition, newRack] = rack.addDevice(definition, inventory);
    // setRack(newRack);
    // return newPosition;
  }

  return (
    <div className={styles.networkDesigner}>
      <UnitPreferenceProvider>
        <InventoryProvider>
          <SelectionProvider>
            <ViewScopeProvider>
              <FloorProvider>
                <div className={styles.networkDesignerView}>
                  <View />
                  <Sidebar />
                </div>
              </FloorProvider>
            </ViewScopeProvider>
          </SelectionProvider>
        </InventoryProvider>
      </UnitPreferenceProvider>
    </div>
  );
}

// todo list:
// scrolling and panning
// conduit (property of a building, has a length and endpoints (room + position))
//     compute necessary size based on what goes in it
// also fixed cables (not in conduit) -- same as conduit, just can't add to it
// text features
//   put model numbers on existing switches, NAS, PDU
//   put port numbers on stuff too
//   put CyberPower logo on UPS
// make ports clickable
// allow connecting ports to other ports
//   draw cables between them if both devices visible
//   show the list of all connections in the sidebar
//   evaluate whether port speeds are appropriate
// replace a device
// choose a suitable switch from the catalog given the devices connected to it

// catalog additions
//   prices
//   store links
//   patch panels
//   rackmount bezels (like for the CGFiber, ThingsInRack stuff generically)
//   brush, vent, and OCD panels
//   gateways
//   wireless APs
//   NVRs
//   NASes
//   desktop/utility switches
//   biscuit boxes
//   Raspberry Pi
//     USB-A port definition
//   rackmount servers, 1-4U
//   PDU HD (and a way to mount things like that in the rack)
//   open racks
//   a few popular racks
//   generic end-use devices -- laptops, desktops, smart TVs, TV boxes, game consoles, IP phones, cameras
// a tool for people to define their own stuff
//   a database to store that stuff so that it's community-driven
// save and load from file (JSON)
// redefine rooms as a boundary (like now) plus a set of walls
//   rooms will need to share walls -- maybe they're part of a floor instead
// wall materials -- implies color and wifi attenuation
// wireless AP range estimates
// camera fields of view
// mikrotik stuff
