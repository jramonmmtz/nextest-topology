import type { Connection, Device } from "@/src/types/network";
import type { EthernetFrame } from "@/src/simulator/ethernet";
import { findPath } from "@/src/simulator/networkPath";
import type { Packet } from "@/src/simulator/packet";

export interface SwitchLearningEntry {
  mac: string;
  interfaceId: string;
}

export function learnMAC(
  macTable: SwitchLearningEntry[],
  sourceMAC: string,
  interfaceId: string
): SwitchLearningEntry[] {
  const existingEntry = macTable.find((entry) => entry.mac === sourceMAC);

  if (existingEntry) {
    return macTable.map((entry) =>
      entry.mac === sourceMAC ? { ...entry, interfaceId } : entry
    );
  }

  return [...macTable, { mac: sourceMAC, interfaceId }];
}

export function processSwitch(
  frame: EthernetFrame,
  switchDevice: Device,
  macTable: SwitchLearningEntry[]
): {
  updatedMacTable: SwitchLearningEntry[];
  forwardingPorts: string[];
} {
  const updatedMacTable = learnMAC(
    macTable,
    frame.sourceMAC,
    switchDevice.interfaces[0]?.id ?? ""
  );

  const destinationEntry = updatedMacTable.find(
    (entry) => entry.mac === frame.destinationMAC
  );

  if (destinationEntry) {
    return {
      updatedMacTable,
      forwardingPorts: [destinationEntry.interfaceId],
    };
  }

  return {
    updatedMacTable,
    forwardingPorts: switchDevice.interfaces.map((item) => item.id),
  };
}

export function sendFrame(
  frame: EthernetFrame,
  sourceDevice: Device,
  targetDevice: Device,
  switchDevice: Device,
  connections: Connection[]
): string[] {
  void connections;

  const sourceInterface = sourceDevice.interfaces[0]?.name ?? "Ethernet0";
  const targetInterface = targetDevice.interfaces[0]?.name ?? "Ethernet0";
  const switchInterface = switchDevice.interfaces[0]?.name ?? "Port 1";

  const path = [
    `${sourceDevice.name} ${sourceInterface}`,
    `|`,
    `${switchDevice.name} ${switchInterface}`,
    `|`,
    `${targetDevice.name} ${targetInterface}`,
  ];

  const learned = learnMAC(
    switchDevice.macTable ?? [],
    frame.sourceMAC,
    switchDevice.interfaces[0]?.id ?? ""
  );

  return [
    ...path,
    `Switch aprende MAC ${frame.sourceMAC}`,
    `MAC table: ${learned.map((entry) => `${entry.mac}=>${entry.interfaceId}`).join(", ")}`,
  ];
}

export function simulatePing(
  sourceDevice: Device,
  targetDevice: Device,
  switchDevice: Device,
  connections: Connection[]
): string[] {
  void connections;

  const frame: EthernetFrame = {
    sourceMAC: "AA:BB:CC:12:34:56",
    destinationMAC: "AA:BB:CC:AA:BB:CC",
    payload: "ping",
  };

  return sendFrame(frame, sourceDevice, targetDevice, switchDevice, connections);
}

export function sendPacket(
  packet: Packet,
  devices: Device[],
  connections: Connection[]
): { path: string[]; log: string[] } {
  const path = findPath(packet.sourceDevice, packet.destinationDevice, devices, connections);

  const log = ["Packet started", ...path, "Packet delivered"];

  return { path, log };
}
