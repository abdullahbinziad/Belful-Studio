import { content } from "@/cms/store";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Cta } from "@/components/sections/Blocks";
import { TeamCard } from "@/components/team/TeamCard";

import { CrewPhoto } from "@/components/team/CrewPhoto";

export const metadata: Metadata = {
  title: "Our Team | Renoun Studio",
  description: "Meet the people behind Renoun Studio, from concept and cinematography to post-production.",
  alternates: { canonical: "/team" },
};

export default async function TeamPage() {
  const { team:displayTeamMembers } = await content();
  const isTeamPreview = !displayTeamMembers.length;
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people behind"
        accent="every frame."
        text="Meet the creatives and production professionals who bring stories to life at Renoun Studio."
      />
      <section aria-label="Team members" className="pb-20 md:pb-32">
        <Container>
          {displayTeamMembers.length === 1 ? (
            <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
              <CrewPhoto className="lg:min-h-[26rem] lg:aspect-auto" />
              <Reveal className="mx-auto h-full w-full max-w-sm lg:max-w-none" delay={0.1}>
                <TeamCard member={displayTeamMembers[0]} sizes="(min-width: 1024px) 32vw, 384px" />
              </Reveal>
            </div>
          ) : (
            <>
              <CrewPhoto className="mb-10 md:mb-14" />
              {isTeamPreview && <p className="mb-6 text-sm text-paper/55">Team profiles are being added.</p>}
              <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {displayTeamMembers.map((member) => (
                  <StaggerItem key={member.id} className="h-full min-w-0">
                    <TeamCard member={member} sizes="(min-width: 1280px) 290px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" />
                  </StaggerItem>
                ))}
              </Stagger>
            </>
          )}
        </Container>
      </section>
      <Cta />
    </>
  );
}
