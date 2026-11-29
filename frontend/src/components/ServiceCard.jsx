import AppLink from "./AppLink.jsx";
import { getServiceIcon } from "../helpers/services/services.schema.js";

/** Service study card with detail link and local comparison toggle button. */
export default function ServiceCard({
  item,
  isCompared,
  isCompareFull,
  onToggleCompare,
}) {
  return (
    <article className="flex flex-col items-start rounded-[15px] border border-[#353d2e] bg-studio-surface p-[30px] md:px-6 md:py-[30px]">
      <p className="mb-6 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
        {item.category}
      </p>
      <div className="mb-5 text-[44px] leading-none text-brand md:mb-7">
        {getServiceIcon(item.id)}
      </div>
      <h3 className="m-0 mb-4 max-w-[230px] text-[28px] leading-[1.3] font-normal tracking-[-0.025em] md:max-w-none md:text-[24px]">
        {item.name}
      </h3>
      <p className="mb-[22px] text-[14px] leading-[1.9] text-studio-muted md:text-[13px]">
        {item.summary}
      </p>
      <AppLink
        to={"/services/" + item.id}
        className="mt-0 mb-5 text-[12px] text-[#d5e9ba] md:mt-auto"
      >
        Explore study ↗
      </AppLink>
      <button
        type="button"
        className="min-h-[44px] border-0 border-b border-[#68745c] bg-transparent py-2 text-left text-[12px] text-inherit"
        onClick={() => onToggleCompare(item.id)}
        disabled={!isCompared && isCompareFull}
      >
        {isCompared ? "Remove from comparison" : "Compare service"}
      </button>
    </article>
  );
}
