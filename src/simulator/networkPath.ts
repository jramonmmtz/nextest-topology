import type { Connection, Device } from "@/src/types/network";

export function findPath(
  sourceDeviceId: string,
  destinationDeviceId: string,
  devices: Device[],
  connections: Connection[]
): string[] {
  if (sourceDeviceId === destinationDeviceId) {
    return [sourceDeviceId];
  }

  const adjacency = new Map<string, string[]>();

  devices.forEach((device) => {
    adjacency.set(device.id, []);
  });

  connections.forEach((connection) => {
    const from = adjacency.get(connection.sourceDevice);
    const to = adjacency.get(connection.targetDevice);

    if (from && to) {
      from.push(connection.targetDevice);
      to.push(connection.sourceDevice);
    }
  });

  const queue: string[] = [sourceDeviceId];
  const visited = new Set<string>([sourceDeviceId]);
  const previous = new Map<string, string | null>();

  while (queue.length > 0) {
    const current = queue.shift();

    if (!current) {
      continue;
    }

    if (current === destinationDeviceId) {
      break;
    }

    const neighbors = adjacency.get(current) ?? [];

    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        previous.set(neighbor, current);
        queue.push(neighbor);
      }
    }
  }

  if (!previous.has(destinationDeviceId) && destinationDeviceId !== sourceDeviceId) {
    return [];
  }

  const path: string[] = [];
  let current: string | null = destinationDeviceId;

  while (current) {
    path.unshift(current);
    current = previous.get(current) ?? null;
  }

  return path;
}
