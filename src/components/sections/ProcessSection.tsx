import { PROCESS_STAGES } from '@/data/site';
import { RevealOnScroll } from '@/components/interactions/RevealOnScroll';

export function ProcessSection() {
  return (
    <section
      aria-labelledby="process-heading"
      className="surface-stone bg-surface text-surface-text py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <h2
              id="process-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-[1.1] text-navy"
            >
              Know how the work progresses before anything begins.
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-light">
              Every job follows a clear sequence from initial enquiry through written scope,
              scheduling, and final testing. Exact inspection and completion timing depends on site
              scope and is confirmed directly with you.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-8 border-t border-surface-divider pt-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-7">
            {PROCESS_STAGES.map((stage, idx) => (
              <li
                key={stage.id}
                className="flex flex-col border-b border-surface-divider pb-6 md:border-b-0 md:pb-0"
              >
                <span className="font-display text-2xl font-bold tabular-nums text-navy">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-navy">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[0.96875rem] leading-[1.55] text-muted-on-light">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </RevealOnScroll>
      </div>
    </section>
  );
}
