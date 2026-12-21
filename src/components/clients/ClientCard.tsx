"use client";

import Image from "next/image";
import { useState } from "react";
import type { Content } from "@/cms/store";

export function ClientCard({ client, detailed = false }: { client: Content["clients"][number]; detailed?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex h-full flex-col items-center rounded-2xl border border-brand/10 bg-white px-5 py-6 text-center text-brand shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg md:rounded-3xl">
      <div className={`relative flex w-full items-center justify-center ${detailed ? "h-36 md:h-44" : "h-24 md:h-28"}`}>
        {!failed ? <Image src={client.logo} alt={`${client.name} logo`} fill sizes={detailed ? "(min-width: 1024px) 250px, 45vw" : "190px"} className="object-contain" onError={() => setFailed(true)} /> : <span className="text-lg font-bold">{client.name}</span>}
      </div>
      <p className="mt-4 text-sm font-semibold">{client.name}</p>
      {detailed && <p className="mt-2 text-xs leading-relaxed text-brand/70">{client.label}</p>}
    </div>
  );
}
