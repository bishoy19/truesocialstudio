import ChannelSliderCard from "../../../components/ChannelSliderCard.jsx";
import MixSummaryPanel from "../../../components/MixSummaryPanel.jsx";
import PageTitle from "../../../components/PageTitle.jsx";
import { useMixLabPage } from "../../../hooks/mix/useMixLabPage.js";

export default function MixLabPage({ query, catalog, source }) {
  const {
    campaigns,
    channels,
    mixState,
    selectedCampaign,
    summary,
    statusText,
    activeChannelBars,
    alias,
    setAlias,
    consent,
    setConsent,
    message,
    busy,
    canSubmit,
    selectCampaign,
    changeChannelPoints,
    loadExampleMix,
    clearLocalMix,
    handleSaveSnapshot,
  } = useMixLabPage({ query, catalog, source });

  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle
        eyebrow="THE CHANNEL-MIX LAB"
        sub="Allocate 100 sample effort points across at least two formats. Arithmetic practice, not a strategy recommendation or forecast."
      >
        A clearer mix.
        <br />
        <em>No real campaign.</em>
      </PageTitle>
      <p className="mb-[22px] text-[11px] leading-[1.8] text-studio-fine">
        Catalog: {source}
      </p>
      <div className="grid grid-cols-1 items-start gap-[35px] md:grid-cols-[1.25fr_1fr] md:gap-[30px] lg:gap-[55px]">
        <div>
          <label className="block text-[12px] text-[#d4ddc9]">
            Fictional campaign
            <select
              value={mixState.campaignId}
              onChange={(e) => selectCampaign(e.target.value)}
              className="mt-[9px] block min-h-[49px] w-full rounded-[7px] border border-studio-border-strong bg-studio-input px-[14px] py-3 text-[13px] text-[#eef7e3]"
            >
              {campaigns.map((campaign) => (
                <option key={campaign.id} value={campaign.id}>
                  {campaign.name}
                </option>
              ))}
            </select>
          </label>
          <div className="mt-[35px] grid grid-cols-1 gap-5 lg:grid-cols-2">
            {channels.map((channel, index) => (
              <ChannelSliderCard
                key={channel.id}
                channel={channel}
                index={index}
                points={mixState.mix[channel.id]}
                onChange={changeChannelPoints}
              />
            ))}
          </div>
        </div>
        <MixSummaryPanel
          selectedCampaign={selectedCampaign}
          mixState={mixState}
          summary={summary}
          statusText={statusText}
          activeChannelBars={activeChannelBars}
          alias={alias}
          onAliasChange={setAlias}
          consent={consent}
          onConsentChange={setConsent}
          message={message}
          busy={busy}
          canSubmit={canSubmit}
          onLoadExample={loadExampleMix}
          onClearLocal={clearLocalMix}
          onSubmit={handleSaveSnapshot}
        />
      </div>
    </main>
  );
}
