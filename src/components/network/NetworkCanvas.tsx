"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent, type MouseEvent as ReactMouseEvent } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Connection,
  type Node,
} from "reactflow";
import "reactflow/dist/style.css";
import APNode from "@/src/components/devices/APNode";
import PCNode from "@/src/components/devices/PCNode";
import RouterNode from "@/src/components/devices/RouterNode";
import SwitchNode from "@/src/components/devices/SwitchNode";
import DeviceInspector from "@/src/components/layout/DeviceInspector";
import Sidebar from "@/src/components/layout/Sidebar";
import TopToolbar from "@/src/components/layout/TopToolbar";
import { useNetworkStore } from "@/src/store/networkStore";
import { sendPacket } from "@/src/simulator/engine";
import { createPacket } from "@/src/simulator/packet";
import type { Device, DeviceType, NetworkEdge, NetworkNode } from "@/src/types/network";
import { generateMacAddress } from "@/src/types/network";

const nodeTypes = {
  pc: PCNode,
  switch: SwitchNode,
  router: RouterNode,
  ap: APNode,
  server: PCNode,
};

const edgeTypes = {};

const buildInterfaces = (type: DeviceType) => {
  if (type === "switch") {
    return ["Port 1", "Port 2", "Port 3", "Port 4"].map((name) => ({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      mac: generateMacAddress(),
    }));
  }

  if (type === "router") {
    return ["G0/0", "G0/1"].map((name) => ({
      id: name.toLowerCase().replace(/[\/]/g, "-"),
      name,
      mac: generateMacAddress(),
    }));
  }

  if (type === "ap") {
    return ["WiFi 0", "WiFi 1"].map((name) => ({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      mac: generateMacAddress(),
    }));
  }

  if (type === "server") {
    return ["Eth0", "Eth1"].map((name) => ({
      id: name.toLowerCase(),
      name,
      mac: generateMacAddress(),
    }));
  }

  return [
    {
      id: "ethernet0",
      name: "Ethernet0",
      mac: generateMacAddress(),
    },
  ];
};

function NetworkCanvasContent() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const reactFlowInstance = useReactFlow();
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const devices = useNetworkStore((state) => state.devices);
  const connections = useNetworkStore((state) => state.connections);
  const selectedDeviceId = useNetworkStore((state) => state.selectedDeviceId);
  const addDevice = useNetworkStore((state) => state.addDevice);
  const addConnection = useNetworkStore((state) => state.addConnection);
  const selectDevice = useNetworkStore((state) => state.selectDevice);
  const updateDevicePosition = useNetworkStore((state) => state.updateDevicePosition);

  const createDevice = useCallback(
    (type: DeviceType, position: { x: number; y: number }) => {
      const deviceCount = devices.filter((device) => device.type === type).length + 1;
      const nextName =
        type === "pc"
          ? `PC-${deviceCount}`
          : type === "switch"
            ? `Switch-${deviceCount}`
            : type === "router"
              ? `Router-${deviceCount}`
              : type === "ap"
                ? `AP-${deviceCount}`
                : `Server-${deviceCount}`;

      const newDevice: Device = {
        id: `${type}-${Date.now()}`,
        name: nextName,
        type,
        interfaces: buildInterfaces(type),
        position,
      };

      addDevice(newDevice);
    },
    [addDevice, devices]
  );

  const nodes = useMemo<NetworkNode[]>(() => {
    return devices.map((device) => ({
      id: device.id,
      type:
        device.type === "switch"
          ? "switch"
          : device.type === "router"
            ? "router"
            : device.type === "ap"
              ? "ap"
              : device.type === "server"
                ? "server"
                : "pc",
      position: device.position ?? { x: 100, y: 100 },
      data: {
        label: device.name,
        kind: device.type,
        interfaces: device.interfaces,
        ...(device.type === "pc" ? { ipAddress: "192.168.1.10" } : {}),
      },
    }));
  }, [devices]);

  const edges = useMemo<NetworkEdge[]>(() => {
    return connections.map((connection) => ({
      id: connection.id,
      source: connection.sourceDevice,
      target: connection.targetDevice,
      sourceHandle: connection.sourcePort,
      targetHandle: connection.targetPort,
      animated: true,
      type: "smoothstep",
      style: { stroke: "#22d3ee", strokeWidth: 2.2 },
    }));
  }, [connections]);

  const handleConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) {
        return;
      }

      addConnection({
        sourceDevice: connection.source,
        sourcePort: connection.sourceHandle ?? "",
        targetDevice: connection.target,
        targetPort: connection.targetHandle ?? "",
      });
    },
    [addConnection]
  );

  const handleNodeDragStop = useCallback(
    (_event: ReactMouseEvent, node: Node) => {
      updateDevicePosition(node.id, node.position);
    },
    [updateDevicePosition]
  );

  const handleNodeClick = useCallback(
    (_event: ReactMouseEvent, node: Node) => {
      selectDevice(node.id);
    },
    [selectDevice]
  );

  useEffect(() => {
    const pcs = devices.filter((device) => device.type === "pc");

    if (pcs.length >= 2) {
      const packet = createPacket(pcs[0].id, pcs[1].id, "ethernet", "hello");
      const result = sendPacket(packet, devices, connections);
      console.log(result.log.join("\n"));
    }
  }, [connections, devices]);

  const handleDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDraggingOver(false);

      const type = event.dataTransfer.getData("application/reactflow") as DeviceType | "";
      if (!type || !reactFlowWrapper.current) {
        return;
      }

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      createDevice(type, position);
    },
    [createDevice, reactFlowInstance]
  );

  const handleDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    setIsDraggingOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDraggingOver(false);
  }, []);

  return (
    <div className="flex min-h-[760px] w-full gap-4 rounded-[32px] border border-slate-800/80 bg-slate-950/50 p-3 shadow-[0_20px_80px_rgba(2,6,23,0.35)] backdrop-blur">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <TopToolbar />

        <div
          ref={reactFlowWrapper}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`relative flex-1 overflow-hidden rounded-[24px] border border-slate-800/80 bg-slate-950 transition-all duration-200 ${
            isDraggingOver ? "border-cyan-400/60 ring-2 ring-cyan-400/20" : ""
          }`}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onConnect={handleConnect}
            onNodeDragStop={handleNodeDragStop}
            onNodeClick={handleNodeClick}
            onNodeDragStart={() => setIsDraggingOver(false)}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            nodesDraggable
            edgesFocusable
            proOptions={{ hideAttribution: true }}
            defaultViewport={{ x: 60, y: 60, zoom: 1.05 }}
          >
            <MiniMap nodeColor={() => "#22d3ee"} pannable zoomable />
            <Controls />
            <Background variant={BackgroundVariant.Lines} gap={24} size={1} color="#1e293b" />
          </ReactFlow>
        </div>
      </div>

      <DeviceInspector device={devices.find((device) => device.id === selectedDeviceId) ?? null} />
    </div>
  );
}

export default function NetworkCanvas() {
  return (
    <ReactFlowProvider>
      <NetworkCanvasContent />
    </ReactFlowProvider>
  );
}
