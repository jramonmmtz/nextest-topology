"use client";

const actions = [
  { label: "Simular", icon: "▶", accent: true },
  { label: "Detener", icon: "⏹" },
  { label: "Guardar", icon: "💾" },
  { label: "Deshacer", icon: "↶" },
  { label: "Rehacer", icon: "↷" },
];

export default function TopToolbar() {
  return (
    <div className="flex items-center justify-between rounded-[20px] border border-slate-800/80 bg-slate-950/70 px-4 py-3 shadow-[0_10px_30px_rgba(2,6,23,0.25)] backdrop-blur">
      <div>
        <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-400/80">
          Modo de operación
        </p>
        <h3 className="text-sm font-semibold text-slate-100">
          Simulador de red profesional
        </h3>
      </div>

      <div className="flex items-center gap-2">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            className={`rounded-xl border px-3 py-2 text-sm transition-all duration-200 ${
              action.accent
                ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25"
                : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-slate-100"
            }`}
          >
            <span className="mr-2">{action.icon}</span>
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}
