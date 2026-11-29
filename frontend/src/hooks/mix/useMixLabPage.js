import { useCallback, useEffect, useState } from "react";
import {
  campaigns as seedCampaigns,
  channels as seedChannels,
} from "../../helpers/catalog.seed.js";
import { withLoading } from "../../helpers/alerts.js";
import {
  EXAMPLE_MIX,
  emptyMix,
  getMixStatusMessage,
  summarize,
} from "../../helpers/mix/mix.schema.js";
import {
  readStoredMixState,
  saveMixSnapshot,
  writeStoredMixState,
} from "../../services/mix/mix.api.js";
import { useSubmitLock } from "../useSubmitLock.js";

/**
 * Manages the Channel-Mix Lab allocation state, local persistence,
 * preset actions, and exclusive SQL snapshot submission.
 */
export function useMixLabPage({ query, catalog, source }) {
  const [mixState, setMixState] = useState(readStoredMixState);
  const [alias, setAlias] = useState("");
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState("");
  const { busy, exclusive } = useSubmitLock();

  useEffect(() => {
    const campaignParam = Number(new URLSearchParams(query).get("campaign"));
    if (seedCampaigns.some((c) => c.id === campaignParam)) {
      setMixState((prev) => ({ ...prev, campaignId: campaignParam }));
    }
  }, [query]);

  useEffect(() => {
    writeStoredMixState(mixState);
  }, [mixState]);

  const summary = summarize(mixState.mix);
  const selectedCampaign =
    catalog.campaigns.find((c) => c.id === mixState.campaignId) || seedCampaigns[0];
  const statusText = getMixStatusMessage(summary);
  const activeChannelBars = seedChannels.filter(
    (channel) => mixState.mix[channel.id] > 0,
  );
  const canSubmit =
    summary.valid && consent && alias.trim().length >= 2 && !busy;

  const selectCampaign = useCallback((campaignId) => {
    setMixState((prev) => ({ ...prev, campaignId: Number(campaignId) }));
    setMessage("");
  }, []);

  const changeChannelPoints = useCallback((channelId, value) => {
    setMixState((prev) => ({
      ...prev,
      mix: { ...prev.mix, [channelId]: Number(value) },
    }));
    setMessage("");
  }, []);

  const loadExampleMix = useCallback(() => {
    setMixState((prev) => ({ ...prev, mix: { ...EXAMPLE_MIX } }));
    setMessage("Sample mix loaded. Not a recommendation.");
  }, []);

  const clearLocalMix = useCallback(() => {
    setMixState({ campaignId: 1, mix: emptyMix() });
    setMessage("Local mix cleared. SQL records are not deleted.");
  }, []);

  const handleSaveSnapshot = exclusive(async () => {
    setMessage("");
    try {
      const payload = {
        alias,
        campaignId: mixState.campaignId,
        mix: seedChannels.map((channel) => ({
          channelId: channel.id,
          points: mixState.mix[channel.id],
        })),
        consent,
      };
      const result = await withLoading("Saving fictional snapshot…", () =>
        saveMixSnapshot(payload),
      );
      setMessage("Fictional SQL snapshot saved. Reference " + result.id);
      setAlias("");
      setConsent(false);
    } catch (error) {
      setMessage(
        error.message +
          " An uncertain acknowledgement may leave a row; check before retrying.",
      );
    }
  });

  return {
    source,
    campaigns: catalog.campaigns,
    channels: catalog.channels,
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
  };
}
