import Image from "next/image";
import type { TeamMember } from "@/content/team";

export function TeamCard({ member, sizes }: { member: TeamMember; sizes: string }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-coal transition-colors duration-500 hover:border-coral/45 md:rounded-[2rem]">
      <div className="relative isolate aspect-[4/5] overflow-hidden bg-smoke">
        {member.image ? (
          <Image
            src={member.image}
            alt={`Portrait of ${member.name}`}
            fill
            sizes={sizes}
            placeholder={typeof member.image === "string" ? "empty" : "blur"}
            style={{ objectPosition: member.imagePosition ?? "50% 40%" }}
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.045]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_50%_25%,#17556a,#0a2935_65%)]" aria-hidden="true">
            <div className="grid size-28 place-items-center rounded-full border border-white/10 bg-white/[0.035] text-coral/45 md:size-32">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.9" className="size-12" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        )}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
      </div>
      <div className="relative flex flex-1 flex-col justify-center px-5 py-5 md:px-6 md:py-6">
        <span aria-hidden="true" className="absolute left-5 right-5 top-0 h-px origin-left scale-x-0 bg-coral transition-transform duration-500 group-hover:scale-x-100" />
        <h3 className="text-xl leading-tight font-medium tracking-tight text-paper md:text-2xl">{member.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-coral/85">{member.designation}</p>
      </div>
    </article>
  );
}
