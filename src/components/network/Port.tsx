"use client";

import { Handle, Position } from "reactflow";

type PortProps = {
  id: string;
  name: string;
  position: "left" | "right";
  type?: "source" | "target";
};

export default function Port({ id, name, position, type = "source" }: PortProps) {
  const handlePosition = position === "left" ? Position.Left : Position.Right;

  return (
    <div className="relative flex items-center justify-center">
      <Handle
        id={id}
        type={type}
        position={handlePosition}
        className="!h-2.5 !w-2.5 !rounded-full !border-0 !bg-cyan-400 !shadow-[0_0_10px_rgba(34,211,238,0.65)]"
      />
      <span className="sr-only">{name}</span>
    </div>
  );
}
