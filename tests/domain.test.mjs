import test from "node:test";
import assert from "node:assert/strict";
import {
  campaigns,
  channels,
  services,
  notes,
} from "../frontend/src/helpers/catalog.seed.js";
import { filterCampaigns } from "../frontend/src/helpers/work/work.schema.js";
import { toggleCompare } from "../frontend/src/helpers/services/services.schema.js";
import {
  summarize,
  emptyMix,
  snapshotSchema,
} from "../frontend/src/helpers/mix/mix.schema.js";
import {
  campaigns as backendCampaigns,
  channels as backendChannels,
  services as backendServices,
  notes as backendNotes,
} from "../backend/src/services/catalog/catalogSeed.js";
import {
  snapshotSchema as backendSnapshotSchema,
  summarizeMix as backendSummarizeMix,
} from "../backend/src/services/snapshots/snapshotService.js";
import { verifySnapshotOriginAndType } from "../backend/src/middleware/snapshotSecurity.js";

const valid = {
  alias: "Signal study",
  campaignId: 1,
  mix: channels.map((c, i) => ({
    channelId: c.id,
    points: [25, 25, 20, 15, 10, 5][i],
  })),
  consent: true,
};

test("distinct campaign slugs", () =>
  assert.equal(new Set(campaigns.map((x) => x.slug)).size, 6));

test("trimmed case insensitive search", () =>
  assert.equal(filterCampaigns(campaigns, " FORM ").length, 1));

test("category search intersection", () =>
  assert.equal(filterCampaigns(campaigns, "Form", "Editorial").length, 0));

test("empty search category", () =>
  assert.equal(filterCampaigns(campaigns, "", "Community").length, 2));

test("empty mix", () => assert.equal(summarize(emptyMix()).remaining, 100));

test("balanced mix needs two formats", () =>
  assert.equal(summarize({ 1: 100, 2: 0 }).valid, false));

test("balanced example", () =>
  assert.deepEqual(summarize({ 1: 50, 2: 50 }), {
    total: 100,
    remaining: 0,
    valid: true,
    active: 2,
    largest: 50,
  }));

test("over capacity", () =>
  assert.equal(summarize({ 1: 70, 2: 60 }).remaining, -30));

test("comparison cap immutable", () => {
  const ids = [1, 2, 3];
  assert.deepEqual(toggleCompare(ids, 4), ids);
  assert.deepEqual(toggleCompare(ids, 2), [1, 3]);
  assert.deepEqual(ids, [1, 2, 3]);
});

test("valid snapshot", () => {
  assert.equal(snapshotSchema.safeParse(valid).success, true);
  assert.equal(backendSnapshotSchema.safeParse(valid).success, true);
});

test("strict invalid payload matrix", () => {
  for (const x of [
    { ...valid, total: 100 },
    { ...valid, consent: false },
    { ...valid, alias: "@real.name" },
    { ...valid, mix: valid.mix.slice(1) },
    { ...valid, mix: valid.mix.map((x) => ({ ...x, points: 100 })) },
    { ...valid, mix: valid.mix.map((x) => ({ ...x, channelId: 1 })) },
    {
      ...valid,
      mix: valid.mix.map((x, i) => ({ ...x, points: i === 0 ? 26 : x.points })),
    },
  ]) {
    assert.equal(snapshotSchema.safeParse(x).success, false);
    assert.equal(backendSnapshotSchema.safeParse(x).success, false);
  }
});

test("frontend and backend seed and summarize parity", () => {
  assert.deepEqual(campaigns, backendCampaigns);
  assert.deepEqual(services, backendServices);
  assert.deepEqual(channels, backendChannels);
  assert.deepEqual(notes, backendNotes);
  assert.deepEqual(summarize({ 1: 25, 2: 25, 3: 50 }), backendSummarizeMix({ 1: 25, 2: 25, 3: 50 }));
});

test("snapshot origin middleware accepts configured and Vite dev origins and rejects missing/foreign origins", () => {
  const middleware = verifySnapshotOriginAndType(3031);
  const runMiddleware = (origin) => {
    let statusCode = null;
    let body = null;
    let nextCalled = false;
    const req = {
      headers: origin === undefined ? {} : { origin },
      is: (type) => type === "application/json",
    };
    const res = {
      status(code) {
        statusCode = code;
        return this;
      },
      json(payload) {
        body = payload;
        return this;
      },
    };
    middleware(req, res, () => {
      nextCalled = true;
    });
    return { statusCode, body, nextCalled };
  };

  assert.equal(runMiddleware("http://localhost:5173").nextCalled, true);
  assert.equal(runMiddleware("http://127.0.0.1:5173").nextCalled, true);
  assert.equal(runMiddleware("http://127.0.0.1:3031").nextCalled, true);
  assert.deepEqual(runMiddleware(undefined), {
    statusCode: 403,
    body: { error: "Origin rejected" },
    nextCalled: false,
  });
  assert.deepEqual(runMiddleware("https://evil.example"), {
    statusCode: 403,
    body: { error: "Origin rejected" },
    nextCalled: false,
  });
});
