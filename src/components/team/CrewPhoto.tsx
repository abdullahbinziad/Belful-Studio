import Image from "next/image";
import crewPhoto from "../../../public/images/production/outdoor-production-team.webp";

export function CrewPhoto({ className = "" }: { className?: string }) {
  return (
    <figure className={`group relative aspect-[3/2] overflow-hidden rounded-3xl bg-smoke md:aspect-[2.4/1] ${className}`}>
      <Image src={crewPhoto} alt="Camera crew collaborating during an outdoor production in Bangladesh" fill placeholder="blur" sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover object-[50%_48%] transition-transform duration-700 group-hover:scale-[1.025]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
      <figcaption className="absolute bottom-0 left-0 p-5 text-sm font-medium text-white md:p-8 md:text-base">On location · Our crew at work</figcaption>
    </figure>
  );
}
