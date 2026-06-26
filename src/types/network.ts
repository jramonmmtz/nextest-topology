import type { Edge, Node } from "reactflow";

export type DeviceType = "pc" | "switch" | "router" | "ap" | "server";

export interface NetworkInterface {
  id: string;
  name: string;
  mac: string;
  connectedTo?: string;
}

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  interfaces: NetworkInterface[];
  macTable?: Array<{ mac: string; interfaceId: string }>;
  position?: { x: number; y: number };
}

export interface Connection {
  id: string;
  sourceDevice: string;
  sourcePort: string;
  targetDevice: string;
  targetPort: string;
}

export interface DeviceNodeData {
  label: string;
  kind: DeviceType;
  interfaces: NetworkInterface[];
  ipAddress?: string;
}

export type NetworkNode = Node<DeviceNodeData>;
export type NetworkEdge = Edge;

export function generateMacAddress(): string {
  const randomOctet = () => Math.floor(Math.random() * 256)
    .toString(16)
    .padStart(2, "0")
    .toUpperCase();

  return `AA:BB:CC:${randomOctet()}:${randomOctet()}:${randomOctet()}`;
}
