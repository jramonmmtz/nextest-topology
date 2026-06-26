export interface Packet {
  id: string;
  sourceDevice: string;
  destinationDevice: string;
  protocol: string;
  payload: string;
}

export function createPacket(
  sourceDevice: string,
  destinationDevice: string,
  protocol = "ethernet",
  payload = "data"
): Packet {
  return {
    id: `pkt-${Date.now()}`,
    sourceDevice,
    destinationDevice,
    protocol,
    payload,
  };
}
