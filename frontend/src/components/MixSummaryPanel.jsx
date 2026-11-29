import ArtIllustration from "./ArtIllustration.jsx";
import DataLimitsNotice from "./DataLimitsNotice.jsx";
import { MIX_BAR_WIDTH_CLASSES } from "../helpers/mix/mix.schema.js";

/**
 * Right-hand summary panel for MixLabPage: live arithmetic,
 * static-width distribution bars, presets, and SQL snapshot submission form.
 */
export default function MixSummaryPanel({
  selectedCampaign,
  mixState,
  summary,
  statusText,
  activeChannelBars,
  alias,
  onAliasChange,
  consent,
  onConsentChange,
  message,
  busy,
  canSubmit,
  onLoadExample,
  onClearLocal,
  onSubmit,
}) {
  const isOverCapacity = summary.remaining < 0;

  return (
    <aside>
      <ArtIllustration
        item={selectedCampaign}
        className="aspect-[1.8] rounded-t-[16px] rounded-b-none"
      />
      <div className="rounded-t-none rounded-b-[16px] border border-t-0 border-studio-border-soft bg-studio-panel p-[27px] md:p-[34px]">
        <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
          YOUR FICTIONAL MIX
        </p>
        <h3 className="m-0 mb-[26px] text-[23px] leading-[1.08] font-normal tracking-[-0.025em]">
          {selectedCampaign.name}
        </h3>
        <div
          className={[
            "my-8 mb-5 text-[75px] leading-none tracking-[-5px]",
            isOverCapacity ? "text-studio-error" : "text-brand",
          ].join(" ")}
        >
          {summary.total}
          <small className="ml-1.5 text-[16px] tracking-normal text-[#b6c5a9]">
            / 100 pts
          </small>
        </div>

        <p
          aria-live="polite"
          className={[
            "mb-[22px] text-[13px] leading-[1.9] md:text-[12px]",
            isOverCapacity ? "text-studio-error" : "text-studio-muted",
          ].join(" ")}
        >
          {statusText}
        </p>

        <p className="mb-[22px] text-[13px] leading-[1.9] text-studio-muted md:text-[12px]">
          {summary.active} active formats · largest share {summary.largest}{" "}
          points
        </p>

        <div>
          {activeChannelBars.map((channel) => {
            const points = mixState.mix[channel.id];
            const widthClass = MIX_BAR_WIDTH_CLASSES[points] || "w-0";
            return (
              <div key={channel.id} className="mt-4">
                <span className="flex justify-between gap-2.5 text-[10px] text-[#d4dfc8]">
                  {channel.name} <b>{points} pts</b>
                </span>
                <div className="mt-2 h-[5px] overflow-hidden rounded-[5px] bg-[#3c4932]">
                  <i className={["block h-full bg-brand", widthClass].join(" ")} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="my-8 flex flex-wrap items-start gap-[15px]">
          <button
            type="button"
            className="min-h-[44px] rounded-[30px] border border-[#49583b] bg-transparent px-[15px] py-2.5 text-[10px] text-[#d3dbc9]"
            onClick={onLoadExample}
          >
            Load example mix
          </button>
          <button
            type="button"
            className="border-0 border-b border-[#68745c] bg-transparent py-2 text-left text-[12px] text-inherit"
            onClick={onClearLocal}
          >
            Clear local mix
          </button>
        </div>

        <form
          onSubmit={onSubmit}
          className="mt-8 border-t border-[#47553b] pt-8 text-[12px]"
        >
          <h3 className="m-0 mb-[26px] text-[22px] leading-[1.08] font-normal tracking-[-0.025em]">
            Optional SQL snapshot
          </h3>
          <DataLimitsNotice />
          <label className="mt-[25px] block text-[12px] text-[#d4ddc9]">
            Fictional alias
            <input
              placeholder="Signal study"
              minLength="2"
              maxLength="32"
              pattern="[a-zA-Z0-9 _-]+"
              required
              value={alias}
              onChange={(e) => onAliasChange(e.target.value)}
              className="mt-[9px] block min-h-[49px] w-full rounded-[7px] border border-studio-border-strong bg-studio-input px-[14px] py-3 text-[13px] text-[#eef7e3]"
            />
          </label>
          <label className="mt-[25px] flex items-start gap-3 text-[11px] leading-[1.9] text-[#d4ddc9] md:text-[10px]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => onConsentChange(e.target.checked)}
              className="mt-1 h-[14px] w-[14px] min-w-[14px] accent-brand"
            />
            I agree to store this fictional mix and understand the limits.
          </label>
          <button
            type="submit"
            className="mt-6 inline-flex min-h-[56px] w-full items-center justify-between gap-8 rounded-[40px] border border-brand bg-brand px-[26px] py-[15px] text-[14px] leading-[1.5] font-semibold text-brand-ink hover:bg-brand-hover"
            disabled={!canSubmit}
          >
            {busy ? "Saving…" : "Save fictional mix ↗"}
          </button>
        </form>

        <p
          className="mt-[25px] mb-0 text-[12px] text-[#d4edb5] [overflow-wrap:anywhere]"
          role="status"
        >
          {message}
        </p>
      </div>
    </aside>
  );
}
