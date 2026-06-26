"use client";

import { memo } from "react";
import type { NodeProps } from "reactflow";
import DeviceNode from "@/src/components/devices/DeviceNode";
import type { DeviceNodeData } from "@/src/types/network";

const PCNode = memo(function PCNode(props: NodeProps<DeviceNodeData>) {
  return <DeviceNode {...props} />;
});

export default PCNode;
