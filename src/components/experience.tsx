import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BriefcaseBusiness, PanelsTopLeft } from "lucide-react";
import JobSpace from "./ui/jobSpace";
import type { ContentExperience } from "@/lib/types";
import AnimatedStarButton from "./ui/animatedStarButton";

const trigger =
  "gap-1.5 text-ink-muted hover:text-ink data-[state=active]:bg-chip data-[state=active]:text-white";
// forceMount keeps both panels in the HTML (crawlers and AI readers see the projects too).
const panel =
  "styled-scrollbar relative mt-4 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=inactive]:hidden md:min-h-0 md:flex-1 md:overflow-y-auto md:pr-2";

export default function Experience({ content }: { content: ContentExperience }) {
  const labels = { visit: content.visit, newTab: content.newTab, stack: content.stack };

  return (
    <section aria-labelledby="experience-title" className="bento-card flex h-full flex-col">
      <h2 id="experience-title" className="sr-only">
        {content.tabsLabel}
      </h2>
      <Tabs defaultValue="jobs" className="flex h-full min-h-0 flex-col gap-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList aria-label={content.tabsLabel} className="gap-1 bg-transparent p-0">
            <TabsTrigger value="jobs" className={trigger}>
              <BriefcaseBusiness size={16} aria-hidden="true" />
              {content.title}
            </TabsTrigger>
            <TabsTrigger value="projects" className={trigger}>
              <PanelsTopLeft size={16} aria-hidden="true" />
              {content.second_title}
            </TabsTrigger>
          </TabsList>
          <AnimatedStarButton
            className="mr-3 max-sm:hidden"
            text={content.services_title.title}
            href={content.services_title.href}
          />
        </div>

        <TabsContent value="jobs" forceMount className={panel}>
          <JobSpace entries={content.jobs} labels={labels} linkOn="company" />
        </TabsContent>
        <TabsContent value="projects" forceMount className={panel}>
          <JobSpace entries={content.projects} labels={labels} linkOn="title" />
        </TabsContent>
      </Tabs>
    </section>
  );
}
