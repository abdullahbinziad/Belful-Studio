import { displayTeamMembers, isTeamPreview } from "@/content/team";
import { Container, SectionHeading, ButtonLink } from "../ui";
import { TeamCarousel } from "../team/TeamCarousel";

import { CrewPhoto } from "../team/CrewPhoto";

export function Team() {
  return (
    <section aria-label="Our team" className="relative isolate overflow-hidden border-y border-white/5 bg-coal/35 py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-52 -z-10 size-[38rem] rounded-full bg-coral/5 blur-[110px]" />
      <Container>
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <SectionHeading eyebrow="Our team" title="The people behind" accent="every frame." />
          <ButtonLink href="/team" variant="ghost">Meet the team</ButtonLink>
        </div>
        <CrewPhoto className="mb-8 md:mb-12" />
        {isTeamPreview && <p className="mb-5 text-sm text-paper/55">Team profiles are being added.</p>}
        <TeamCarousel members={displayTeamMembers} />
      </Container>
    </section>
  );
}
