"use client";

import { useNetworkStore } from "@/src/store/networkStore";
import type { Device } from "@/src/types/network";

interface DeviceInspectorProps {
  device: Device | null;
}

export default function DeviceInspector({ device }: DeviceInspectorProps) {
  const updateDevice = useNetworkStore((state) => state.updateDevice);
  const selectDevice = useNetworkStore((state) => state.selectDevice);

  if (!device) {
    return (
      <aside className="w-80 shrink-0 rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Inspector</p>
        <p className="mt-3 text-sm text-slate-400">
          Selecciona un dispositivo para ver y editar sus propiedades.
        </p>
      </aside>
    );
  }

  const handleFieldChange = (field: keyof Device, value: string) => {
    updateDevice(device.id, { [field]: value });
  };

  return (
    <aside className="w-80 shrink-0 rounded-2xl border border-cyan-400/20 bg-slate-900/90 p-4 shadow-2xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-cyan-300">
            Inspector
          </p>
          <h2 className="text-lg font-semibold text-slate-100">{device.name}</h2>
        </div>
        <button
          type="button"
          onClick={() => selectDevice(null)}
          className="text-sm text-slate-400 hover:text-slate-100"
        >
          Cerrar
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <label className="block text-sm text-slate-300">
          <span className="mb-1 block">Nombre</span>
          <input
            value={device.name}
            onChange={(event) => handleFieldChange("name", event.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100"
          />
        </label>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
          <p className="text-sm font-semibold text-slate-200">Tipo</p>
          <p className="mt-1 text-sm text-slate-400">{device.type}</p>
        </div>

        {device.type === "pc" ? (
          <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3">
            <p className="text-sm font-semibold text-slate-200">Configuración PC</p>
            <label className="block text-sm text-slate-300">
              <span className="mb-1 block">IP</span>
              <input className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100" placeholder="192.168.1.10" />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="mb-1 block">Máscara</span>
              <input className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100" placeholder="255.255.255.0" />
            </label>
            <label className="block text-sm text-slate-300">
              <span className="mb-1 block">Gateway</span>
              <input className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100" placeholder="192.168.1.1" />
            </label>
          </div>
        ) : null}

        {device.type === "switch" ? (
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
            <p className="text-sm font-semibold text-slate-200">Puertos</p>
            <div className="mt-2 space-y-2">
              {device.interfaces.map((interfaceItem) => (
                <div key={interfaceItem.id} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300">
                  <div className="font-medium">{interfaceItem.name}</div>
                  <div className="text-xs text-slate-500">{interfaceItem.mac}</div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {device.type === "router" ? (
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
            <p className="text-sm font-semibold text-slate-200">Interfaces</p>
            <div className="mt-2 space-y-2">
              {device.interfaces.map((interfaceItem) => (
                <div key={interfaceItem.id} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300">
                  <div className="font-medium">{interfaceItem.name}</div>
                  <div className="text-xs text-slate-500">{interfaceItem.mac}</div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
          <p className="text-sm font-semibold text-slate-200">Interfaces</p>
          <div className="mt-2 space-y-2">
            {device.interfaces.map((interfaceItem) => (
              <div key={interfaceItem.id} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300">
                <div className="font-medium">{interfaceItem.name}</div>
                <div className="text-xs text-slate-500">{interfaceItem.mac}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
