"use client";

import type { DeviceType } from "@/src/types/network";

type PaletteItem = {
  type: DeviceType;
  icon: string;
  title: string;
  subtitle: string;
};

const paletteItems: PaletteItem[] = [
  {
    type: "pc",
    icon: "🖥",
    title: "PC",
    subtitle: "Host final",
  },
  {
    type: "switch",
    icon: "🔲",
    title: "Switch",
    subtitle: "Conmutador",
  },
  {
    type: "router",
    icon: "🌐",
    title: "Router",
    subtitle: "Gateway",
  },
  {
    type: "ap",
    icon: "📡",
    title: "Access Point",
    subtitle: "Wi-Fi",
  },
  {
    type: "server",
    icon: "🗄",
    title: "Servidor",
    subtitle: "Servicios",
  },
];

export default function Sidebar() {
  return (
    <aside className="network-panel hidden w-72 shrink-0 flex-col rounded-[24px] border border-slate-800/80 bg-slate-950/80 p-4 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur xl:flex">
      <div className="mb-4">
        <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-400/80">
          Dispositivos
        </p>
        <h2 className="mt-2 text-lg font-semibold text-slate-100">
          Biblioteca de red
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Arrastra nodos al canvas para montar tu topología.
        </p>
      </div>

      <div className="space-y-2">
        {paletteItems.map((item) => (
          <div
            key={item.type}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData("application/reactflow", item.type);
              event.dataTransfer.effectAllowed = "copy";
            }}
            className="group cursor-grab rounded-2xl border border-slate-800/70 bg-slate-900/70 p-3 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-800/80"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-xl">
                {item.icon}
              </div>
              <div>
                <div className="font-semibold text-slate-100">{item.title}</div>
                <div className="text-sm text-slate-400">{item.subtitle}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3">
        <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-300">
          Estado
        </p>
        <div className="mt-2 flex items-center gap-2 text-sm text-slate-200">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          Monitoreo activo
        </div>
      </div>
    </aside>
  );
}
