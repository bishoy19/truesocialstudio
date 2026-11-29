import AppLink from "./AppLink.jsx";
import ArtIllustration from "./ArtIllustration.jsx";

/** Fictional campaign card preserving .campaign-card selector contract. */
export default function CampaignCard({ item }) {
  return (
    <AppLink to={"/work/" + item.slug} className="campaign-card group min-w-0">
      <ArtIllustration
        item={item}
        className="transition-[filter] group-hover:brightness-112"
      />
      <p className="mt-5 mb-3 text-[9px] leading-[1.6] font-semibold tracking-[1.8px] text-[#a9bd90] uppercase md:mt-6">
        {item.category} / fictional study
      </p>
      <h3 className="m-0 mb-3 flex items-center justify-between gap-2.5 text-[28px] leading-[1.08] font-normal tracking-[-0.025em] md:text-[25px]">
        {item.name}
        <span className="text-[20px] text-[#b7da87]">↗</span>
      </h3>
      <p className="mb-[22px] text-[14px] text-studio-muted md:text-[13px]">
        {item.subtitle}
      </p>
    </AppLink>
  );
}
