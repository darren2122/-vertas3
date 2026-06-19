"use client";

import dynamic from "next/dynamic";

// The Canvas/WebGL context only exists in the browser, so it's loaded
// client-side only (ssr: false). This is the standard pattern for any
// react-three-fiber scene in Next.js.
const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });

export default function Home() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#0a0a0a]">
      <Scene />

      <div className="pointer-events-none absolute left-6 top-6 select-none">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
          briva7 / lab
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-zinc-100">
          3D starter
        </h1>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-6 select-none font-mono text-xs text-zinc-500">
        drag to orbit · scroll to zoom
      </div>
    </main>
  );
}
