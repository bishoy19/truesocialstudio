import AppLink from "./AppLink.jsx";

/** Global studio footer with quick CTA and data-limits link. */
export default function LayoutFooter() {
  return (
    <footer className="border-t border-[#344228] bg-studio-footer pt-[65px] pb-[35px] md:pt-[85px]">
      <div className="mx-auto w-[min(1240px,calc(100%-40px))] md:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
        <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
          A SMALL IDEA. A CLEARER DIRECTION.
        </p>
        <div className="mb-[50px] block md:mb-[70px] md:flex md:items-end md:justify-between md:gap-[50px]">
          <h2 className="m-0 text-[55px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(48px,5.8vw,86px)]">
            Make space
            <br />
            for <em>the signal.</em>
          </h2>
          <AppLink
            to="/mix"
            className="mt-[25px] inline-flex min-h-[56px] items-center justify-between gap-8 rounded-[40px] border border-brand bg-brand px-[26px] py-[15px] text-[14px] leading-[1.5] font-semibold text-brand-ink hover:bg-brand-hover md:mt-0"
          >
            Build a fictional mix <span className="text-[22px]">↗</span>
          </AppLink>
        </div>
        <div className="flex flex-col items-start justify-between gap-[25px] border-t border-[#394a2d] pt-[35px] md:flex-row md:items-center md:gap-[35px]">
          <AppLink
            to="/"
            className="text-[25px] leading-none font-bold tracking-[-1.6px] whitespace-nowrap md:text-[27px]"
          >
            TrueSocial
            <span className="ml-[5px] align-middle text-[31px] text-brand md:text-[36px]">
              ✳
            </span>
          </AppLink>
          <p className="m-0 text-[11px] text-[#aab99c] md:text-[10px]">
            Independent educational concept.
            <br />
            No real agency or connected accounts.
          </p>
          <AppLink
            to="/privacy"
            className="text-[11px] text-[#aab99c] md:text-[10px]"
          >
            Data &amp; limits
          </AppLink>
        </div>
      </div>
    </footer>
  );
}
