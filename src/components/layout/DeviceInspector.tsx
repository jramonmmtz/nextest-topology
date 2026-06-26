"use client";

import { useNetworkStore } from "@/src/store/networkStore";
import type { Device } from "@/src/types/network";

interface DeviceInspectorProps {
  device: Device | null;
}

const statusMap: Record<string, { label: string; dot: string }> = {
  pc: { label: "Online", dot: "bg-emerald-400" },
  switch: { label: "Online", dot: "bg-emerald-400" },
  router: { label: "Warning", dot: "bg-amber-400" },
  ap: { label: "Online", dot: "bg-emerald-400" },
  server: { label: "Online", dot: "bg-emerald-400" },
};

export default function DeviceInspector({ device }: DeviceInspectorProps) {
  const updateDevice = useNetworkStore((state) => state.updateDevice);
  const selectDevice = useNetworkStore((state) => state.selectDevice);

  if (!device) {
    return (
      <aside className="network-panel hidden w-80 shrink-0 flex-col rounded-[24px] border border-slate-800/80 bg-slate-950/80 p-4 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur xl:flex">
        <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-400/80">
          Información
        </p>
        <div className="mt-6 rounded-2xl border border-dashed border-slate-800 bg-slate-900/60 p-5 text-center text-sm text-slate-400">
          Selecciona un dispositivo para inspeccionar su estado, puertos y configuración.
        </div>
      </aside>
    );
  }

  const status = statusMap[device.type] ?? statusMap.pc;

  return (
    <aside className="network-panel hidden w-80 shrink-0 flex-col rounded-[24px] border border-slate-800/80 bg-slate-950/80 p-4 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur xl:flex">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-400/80">
            Inspector
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-100">{device.name}</h2>
        </div>
        <button
          type="button"
          onClick={() => selectDevice(null)}
          className="rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-1 text-sm text-slate-400 transition hover:text-slate-100"
        >
          Cerrar
        </button>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-800/70 bg-slate-900/70 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-100">{device.name}</p>
            <p className="text-sm text-slate-400">
              {device.type === "switch"
                ? "Cisco 2960"
                : device.type === "router"
                  ? "Cisco ISR"
                  : device.type === "ap"
                    ? "Wireless Access"
                    : device.type === "server"
                      ? "Enterprise Server"
                      : "Endpoint"}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-950/70 px-3 py-1 text-xs text-slate-300">
            <span className={`h-2.5 w-2.5 rounded-full ${status.dot}`} />
            {status.label}
          </div>
        </div>

        <div className="mt-4 grid gap-3 text-sm">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500">
              Nombre
            </div>
            <input
              value={device.name}
              onChange={(event) => updateDevice(device.id, { name: event.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none ring-0"
            />
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500">
              IP / Host
            </div>
            <div className="mt-2 text-sm text-slate-300">192.168.1.{device.type === "router" ? "1" : "10"}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500">
              Puertos
            </div>
            <div className="mt-2 space-y-2">
              {device.interfaces.map((interfaceItem) => (
                <div key={interfaceItem.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-300">
                  <span>{interfaceItem.name}</span>
                  <span className="text-xs text-slate-500">UP</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
