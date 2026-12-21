import Image, { type StaticImageData } from "next/image";
import { Container, SectionHeading, ButtonLink } from "../ui";
import locationInterview from "../../../public/images/production/location-interview.webp";
import harvestDocumentary from "../../../public/images/production/harvest-documentary.webp";
import cameraPerspective from "../../../public/images/production/camera-perspective.webp";
import fieldInterview from "../../../public/images/production/field-interview.webp";
import gimbalOnLocation from "../../../public/images/production/gimbal-on-location.webp";

import droneCoverage from "../../../public/images/production/drone-event-coverage.webp";

const photos: { src: StaticImageData; alt: string; caption: string; position?: string }[] = [
  { src: droneCoverage, alt: "Drone controller displaying an aerial view of an outdoor event", caption: "Aerial event coverage", position: "object-[50%_57%]" },
  { src: locationInterview, alt: "A camera operator filming an interview in the courtyard of a building", caption: "On-location interview", position: "object-[50%_65%]" },
  { src: gimbalOnLocation, alt: "A camera operator following an interview subject with a handheld gimbal on a tree-lined road", caption: "Field production", position: "object-[60%_50%]" },
  { src: cameraPerspective, alt: "Close-up of a camera and gimbal framing an interview subject among green fields", caption: "Behind the lens", position: "object-[55%_50%]" },
  { src: harvestDocumentary, alt: "A filming crew speaking with people beside a harvest of rice in a field", caption: "Documentary storytelling" },
  { src: fieldInterview, alt: "Camera operator filming a group of people in a golden rice field", caption: "Stories on location", position: "object-[55%_50%]" },
];

export function OnLocation() {
  return (
    <section aria-label="Behind the scenes" className="py-16 md:py-24">
      <Container>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <SectionHeading eyebrow="Behind the scenes" title="Real stories." accent="Real locations." text="A look at our crew at work, from interviews and documentary shoots to stories filmed out in the field." />
          </div>
          <ButtonLink href="/about" variant="ghost">Meet Renoun Studio</ButtonLink>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
          {photos.map((photo) => (
            <figure key={photo.caption} className={`group relative overflow-hidden rounded-2xl bg-smoke ${"aspect-[4/3]"}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, 50vw"
                className={`object-cover transition-transform duration-700 group-hover:scale-[1.035] ${photo.position ?? "object-center"}`}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 px-3 pb-3 text-xs font-medium text-white md:px-5 md:pb-5 md:text-sm">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
