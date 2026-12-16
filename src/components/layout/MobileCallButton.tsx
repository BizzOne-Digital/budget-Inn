import { CallButton } from "@/components/shared/CallButton";

/** Fixed call bar on small screens. The footer reserves matching space below its content. */
export function MobileCallButton() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-white px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
      <CallButton className="w-full">Call for Rates</CallButton>
    </div>
  );
}
