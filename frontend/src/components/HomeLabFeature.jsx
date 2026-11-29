import AppLink from "./AppLink.jsx";
import ArtIllustration from "./ArtIllustration.jsx";

/** Channel-mix lab feature callout section on HomePage. */
export default function HomeLabFeature({ campaign }) {
  return (
    <section className="mx-auto grid w-[min(1240px,calc(100%-40px))] grid-cols-1 items-center gap-[35px] rounded-[18px] bg-studio-feature px-[23px] py-7 md:w-[min(1240px,calc(100%-64px))] md:grid-cols-2 md:gap-[45px] md:rounded-[25px] md:p-10 lg:w-[min(1240px,calc(100%-96px))] lg:gap-[90px] lg:p-[60px]">
      <ArtIllustration
        item={campaign}
        className="aspect-[1.15] rounded-t-[50%] rounded-b-[20px] md:aspect-[1.16]"
      />
      <div>
        <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
          THE CHANNEL-MIX LAB
        </p>
        <h2 className="m-0 mb-[26px] text-[43px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
          Make your
          <br />
          <em>effort add up.</em>
        </h2>
        <p className="mb-[22px] max-w-[750px] text-[16px] leading-[1.9] text-studio-lead md:text-[19px] md:leading-[1.85]">
          Share 100 sample points across six content formats. See the trade-offs
          without a real campaign or a spending decision.
        </p>
        <AppLink
          className="inline-flex min-h-[56px] items-center justify-between gap-8 rounded-[40px] border border-brand bg-brand px-[26px] py-[15px] text-[14px] leading-[1.5] font-semibold text-brand-ink hover:bg-brand-hover"
          to="/mix"
        >
          Try the allocation lab ↗
        </AppLink>
      </div>
    </section>
  );
}
