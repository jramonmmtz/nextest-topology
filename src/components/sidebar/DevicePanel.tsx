"use client";

import type { DeviceType } from "@/src/types/network";

type DevicePanelItem = {
  type: DeviceType;
  icon: string;
  title: string;
  description: string;
};

const panelItems: DevicePanelItem[] = [
  {
    type: "pc",
    icon: "🖥️",
    title: "PC",
    description: "Host final",
  },
  {
    type: "switch",
    icon: "🔲",
    title: "Switch",
    description: "Concentrador de red",
  },
  {
    type: "router",
    icon: "🌐",
    title: "Router",
    description: "Enrutador",
  },
];

export default function DevicePanel() {
  return (
    <aside className="w-64 shrink-0 rounded-2xl border border-cyan-400/20 bg-slate-900/80 p-4 shadow-2xl backdrop-blur">
      <div className="mb-4">
        <p className="text-[11px] uppercase tracking-[0.35em] text-cyan-300">
          Dispositivos
        </p>
        <h2 className="mt-2 text-lg font-semibold text-slate-100">
          Arrastra al canvas
        </h2>
      </div>

      <div className="space-y-3">
        {panelItems.map((item) => (
          <div
            key={item.type}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData("application/reactflow", item.type);
              event.dataTransfer.effectAllowed = "copy";
            }}
            className="cursor-grab rounded-xl border border-slate-700 bg-slate-800/80 p-3 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400 hover:bg-slate-700"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="font-semibold text-slate-100">{item.title}</div>
                <div className="text-sm text-slate-400">{item.description}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
