export interface EthernetFrame {
  sourceMAC: string;
  destinationMAC: string;
  payload: string;
}

export function createEthernetFrame(
  sourceMAC: string,
  destinationMAC: string,
  payload: string
): EthernetFrame {
  return {
    sourceMAC,
    destinationMAC,
    payload,
  };
}
