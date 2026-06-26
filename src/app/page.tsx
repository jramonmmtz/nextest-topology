import NetworkCanvas from "@/src/components/network/NetworkCanvas";

export default function HomePage() {
  return (
    <main className="network-shell min-h-screen px-4 py-4 text-slate-50 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-full max-w-7xl flex-col">
        <NetworkCanvas />
      </div>
    </main>
  );
}
