import { content } from "@/cms/store";
import { Container, SectionHeading, ButtonLink } from "../ui";
import { TeamCarousel } from "../team/TeamCarousel";
import { TeamCard } from "../team/TeamCard";
import { Reveal } from "../motion";

import { CrewPhoto } from "../team/CrewPhoto";

export async function Team() {
  const { team:displayTeamMembers } = await content();
  const isTeamPreview = !displayTeamMembers.length;
  if(isTeamPreview)return null;
  return (
    <section aria-label="Our team" className="relative isolate overflow-hidden border-y border-white/5 bg-coal/35 py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-52 -z-10 size-[38rem] rounded-full bg-coral/5 blur-[110px]" />
      <Container>
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <SectionHeading eyebrow="Our team" title="The people behind" accent="every frame." />
          <ButtonLink href="/team" variant="ghost">Meet the team</ButtonLink>
        </div>
        {displayTeamMembers.length === 1 ? (
          <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
            <CrewPhoto className="lg:min-h-[26rem] lg:aspect-auto" />
            <Reveal className="mx-auto h-full w-full max-w-sm lg:max-w-none" delay={0.1}>
              <TeamCard member={displayTeamMembers[0]} sizes="(min-width: 1024px) 32vw, 384px" />
            </Reveal>
          </div>
        ) : (
          <>
            <CrewPhoto className="mb-8 md:mb-12" />
            {isTeamPreview && <p className="mb-5 text-sm text-paper/55">Team profiles are being added.</p>}
            <TeamCarousel members={displayTeamMembers} />
          </>
        )}
      </Container>
    </section>
  );
}
