"use client";

import { memo } from "react";
import type { NodeProps } from "reactflow";
import DeviceNode from "@/src/components/devices/DeviceNode";
import type { DeviceNodeData } from "@/src/types/network";

const SwitchNode = memo(function SwitchNode(props: NodeProps<DeviceNodeData>) {
  return <DeviceNode {...props} />;
});

export default SwitchNode;
