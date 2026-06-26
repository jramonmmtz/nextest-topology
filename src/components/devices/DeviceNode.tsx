"use client";

import { Handle, Position, type NodeProps } from "reactflow";
import type { DeviceNodeData, DeviceType } from "@/src/types/network";

type DeviceNodeSpec = {
  icon: string;
  subtitle: string;
  accent: string;
};

const specs: Record<DeviceType, DeviceNodeSpec> = {
  pc: {
    icon: "🖥",
    subtitle: "Host final",
    accent: "from-cyan-500/20 to-slate-900",
  },
  switch: {
    icon: "🔲",
    subtitle: "Switch",
    accent: "from-violet-500/20 to-slate-900",
  },
  router: {
    icon: "🌐",
    subtitle: "Router",
    accent: "from-emerald-500/20 to-slate-900",
  },
  ap: {
    icon: "📡",
    subtitle: "Access Point",
    accent: "from-amber-500/20 to-slate-900",
  },
  server: {
    icon: "🗄",
    subtitle: "Servidor",
    accent: "from-fuchsia-500/20 to-slate-900",
  },
};

export default function DeviceNode({ data, selected }: NodeProps<DeviceNodeData>) {
  const spec = specs[data.kind] ?? specs.pc;
  const isRouterLike = data.kind === "router" || data.kind === "switch";
  const status = data.kind === "router" ? "Warning" : "Online";

  return (
    <div
      className={`min-w-[142px] rounded-[20px] border bg-gradient-to-br ${spec.accent} px-3 py-3 shadow-[0_10px_30px_rgba(2,6,23,0.3)] transition-all duration-200 ${
        selected
          ? "border-cyan-400/70 shadow-cyan-400/20 ring-2 ring-cyan-400/20"
          : "border-slate-800/80 hover:-translate-y-1 hover:shadow-cyan-400/10"
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
          {status}
        </span>
      </div>

      <div className="flex justify-center text-2xl">{spec.icon}</div>
      <div className="mt-2 text-center text-[10px] uppercase tracking-[0.3em] text-slate-400">
        {spec.subtitle}
      </div>
      <div className="mt-1 text-center text-sm font-semibold text-slate-100">
        {data.label}
      </div>
      <div className="mt-1 text-center text-[11px] text-slate-400">
        {data.kind === "pc" ? data.ipAddress ?? "192.168.1.10" : isRouterLike ? "Interfaz activa" : "Puerto listo"}
      </div>

      <div className="mt-3 flex flex-col items-center gap-2">
        {data.interfaces.slice(0, 4).map((interfaceItem, index) => {
          const isSwitch = data.kind === "switch";
          const handlePosition = isSwitch
            ? index === 0
              ? Position.Left
              : Position.Right
            : index % 2 === 0
              ? Position.Left
              : Position.Right;
          const handleType = isSwitch
            ? index === 0
              ? "target"
              : "source"
            : data.kind === "router"
              ? "source"
              : "target";

          return (
            <div key={interfaceItem.id} className="relative flex items-center justify-center">
              <Handle
                id={interfaceItem.id}
                type={handleType}
                position={handlePosition}
                className="!h-2.5 !w-2.5 !rounded-full !border-0 !bg-cyan-400 !shadow-[0_0_10px_rgba(34,211,238,0.65)]"
              />
              <span className="sr-only">{interfaceItem.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
