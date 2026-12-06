import { ClipboardCheck, FileSearch, MessageSquare, ShieldCheck, Wrench } from 'lucide-react';
import { Timeline, type TimelineItem } from '@/components/ui/timeline';
import { PROCESS_STAGES } from '@/data/site';
import { RevealOnScroll } from '@/components/interactions/RevealOnScroll';

const STAGE_ICONS = {
  enquiry: MessageSquare,
  clarify: FileSearch,
  assessment: ClipboardCheck,
  scheduling: Wrench,
  handover: ShieldCheck,
};

export function ProcessSection() {
  const items: TimelineItem[] = PROCESS_STAGES.map((stage, idx) => {
    const Icon = STAGE_ICONS[stage.id];
    return {
      id: stage.id,
      title: stage.title,
      description: stage.description,
      status: idx === 0 ? 'completed' : idx === 1 ? 'active' : 'default',
      icon: <Icon className="h-3.5 w-3.5" aria-hidden="true" />,
    };
  });

  return (
    <section
      aria-labelledby="process-heading"
      className="bg-stone py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <h2
              id="process-heading"
              className="font-display text-[clamp(1.85rem,3.1vw,2.7rem)] font-medium leading-[1.08] text-ink"
            >
              Know how the work progresses before anything begins.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Every job follows a clear sequence from initial enquiry through written scope,
              scheduling, and final testing. Exact inspection and completion timing depends on site
              scope and is confirmed directly with you.
            </p>
          </div>

          <div className="mt-12 rounded-[2rem] border border-hairline bg-limestone/85 p-6 sm:p-10">
            <div className="hidden lg:block">
              <Timeline
                items={items}
                orientation="horizontal"
                variant="spacious"
                surface="light"
                showTimestamps={false}
              />
            </div>
            <div className="lg:hidden">
              <Timeline
                items={items}
                orientation="vertical"
                variant="default"
                surface="light"
                showTimestamps={false}
              />
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
