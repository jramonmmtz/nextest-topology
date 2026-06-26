import { create } from "zustand";
import type { Connection, Device, NetworkInterface } from "@/src/types/network";
import { generateMacAddress } from "@/src/types/network";

interface NetworkStore {
  devices: Device[];
  connections: Connection[];
  selectedDeviceId: string | null;
  addDevice: (device: Device) => void;
  removeDevice: (deviceId: string) => void;
  addConnection: (connection: Omit<Connection, "id">) => void;
  selectDevice: (deviceId: string | null) => void;
  updateDevice: (deviceId: string, data: Partial<Device>) => void;
  updateDevicePosition: (deviceId: string, position: { x: number; y: number }) => void;
}

const createInterface = (name: string): NetworkInterface => ({
  id: name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/\//g, "-"),
  name,
  mac: generateMacAddress(),
});

const initialDevices: Device[] = [
  {
    id: "router-01",
    name: "Router-01",
    type: "router",
    interfaces: [
      createInterface("G0/0"),
      createInterface("G0/1"),
    ],
    position: { x: 320, y: 20 },
  },
  {
    id: "switch-01",
    name: "Switch-01",
    type: "switch",
    interfaces: [
      createInterface("Port 1"),
      createInterface("Port 2"),
      createInterface("Port 3"),
      createInterface("Port 4"),
    ],
    macTable: [],
    position: { x: 320, y: 220 },
  },
  {
    id: "pc-01",
    name: "PC-01",
    type: "pc",
    interfaces: [createInterface("Ethernet0")],
    position: { x: 80, y: 380 },
  },
  {
    id: "pc-02",
    name: "PC-02",
    type: "pc",
    interfaces: [createInterface("Ethernet0")],
    position: { x: 560, y: 380 },
  },
];

const initialConnections: Connection[] = [
  {
    id: "conn-router-switch",
    sourceDevice: "router-01",
    sourcePort: "g0-0",
    targetDevice: "switch-01",
    targetPort: "port-1",
  },
  {
    id: "conn-switch-pc1",
    sourceDevice: "switch-01",
    sourcePort: "port-2",
    targetDevice: "pc-01",
    targetPort: "ethernet0",
  },
  {
    id: "conn-switch-pc2",
    sourceDevice: "switch-01",
    sourcePort: "port-3",
    targetDevice: "pc-02",
    targetPort: "ethernet0",
  },
];

export const useNetworkStore = create<NetworkStore>((set) => ({
  devices: initialDevices,
  connections: initialConnections,
  selectedDeviceId: null,
  addDevice: (device) =>
    set((state) => ({
      devices: [...state.devices, device],
    })),
  removeDevice: (deviceId) =>
    set((state) => ({
      devices: state.devices.filter((device) => device.id !== deviceId),
      connections: state.connections.filter(
        (connection) =>
          connection.sourceDevice !== deviceId && connection.targetDevice !== deviceId
      ),
    })),
  addConnection: (connection) =>
    set((state) => ({
      connections: [
        ...state.connections,
        {
          id: `conn-${Date.now()}`,
          ...connection,
        },
      ],
      devices: state.devices.map((device) => {
        if (device.id === connection.sourceDevice) {
          return {
            ...device,
            interfaces: device.interfaces.map((interfaceItem) =>
              interfaceItem.id === connection.sourcePort
                ? { ...interfaceItem, connectedTo: connection.targetPort }
                : interfaceItem
            ),
          };
        }

        if (device.id === connection.targetDevice) {
          return {
            ...device,
            interfaces: device.interfaces.map((interfaceItem) =>
              interfaceItem.id === connection.targetPort
                ? { ...interfaceItem, connectedTo: connection.sourcePort }
                : interfaceItem
            ),
          };
        }

        return device;
      }),
    })),
  selectDevice: (deviceId) =>
    set(() => ({
      selectedDeviceId: deviceId,
    })),
  updateDevice: (deviceId, data) =>
    set((state) => ({
      devices: state.devices.map((device) =>
        device.id === deviceId ? { ...device, ...data } : device
      ),
    })),
  updateDevicePosition: (deviceId, position) =>
    set((state) => ({
      devices: state.devices.map((device) =>
        device.id === deviceId ? { ...device, position } : device
      ),
    })),
}));
