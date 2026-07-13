"use strict";
(() => {
  // src/data/syntheticFixtures.ts
  var DEMO_FORMULA = "f1";
  var sfSimpleGrossUsd = {
    id: "sf-simple-gross-usd",
    tag: "simple_gross_split",
    description: "Synthetic demo: even-weight trio splits gross pay with no expenses or leader cut.",
    meta: {
      bandName: "The Cedar Lantern Trio",
      venueName: "North Wharf Pavilion",
      gigLabel: "Harbor Lights Session",
      dateIso: "2026-04-12"
    },
    members: [
      { memberId: "cedar-keys", displayName: "Rio Cedar", role: "keys" },
      { memberId: "cedar-bass", displayName: "Mara Lantern", role: "bass" },
      { memberId: "cedar-drums", displayName: "Pax North", role: "drums" }
    ],
    seed: 0,
    currency: { code: "USD", exponent: 2 },
    formulaVersion: DEMO_FORMULA,
    input: {
      grossMinor: 12e3,
      tipsMinor: 0,
      expenses: [],
      members: [
        { memberId: "cedar-keys", weight: 1 },
        { memberId: "cedar-bass", weight: 1 },
        { memberId: "cedar-drums", weight: 1 }
      ],
      cut: { kind: "fixed", valueMinor: 0 },
      tipsRule: "equal"
    },
    expectedOutcome: "success"
  };
  var sfExpensesFirst = {
    id: "sf-expenses-waterfall",
    tag: "expenses",
    description: "Synthetic demo: travel and backline costs deducted before leader cut and member shares.",
    meta: {
      bandName: "Velvet Compass Quartet",
      venueName: "Glasshouse Atrium Hall",
      gigLabel: "Compass Points Showcase",
      dateIso: "2026-05-03"
    },
    members: [{ memberId: "compass-lead", displayName: "Ivy Compass", role: "vocals" }],
    seed: 0,
    currency: { code: "USD", exponent: 2 },
    formulaVersion: DEMO_FORMULA,
    input: {
      grossMinor: 5e3,
      tipsMinor: 0,
      expenses: [300, 200],
      members: [{ memberId: "compass-lead", weight: 1 }],
      cut: { kind: "fixed", valueMinor: 500 },
      tipsRule: "equal"
    },
    expectedOutcome: "success"
  };
  var sfFixedLeaderCut = {
    id: "sf-fixed-leader-cut",
    tag: "fixed_cut",
    description: "Synthetic demo: fixed leader fee in minor units before weighted member remainder.",
    meta: {
      bandName: "Moonlit Rail Collective",
      venueName: "Copper Rail Ballroom",
      gigLabel: "Midnight Freight Set",
      dateIso: "2026-03-18"
    },
    members: [
      { memberId: "rail-a", displayName: "Sage Rail", role: "guitar" },
      { memberId: "rail-b", displayName: "Wren Copper", role: "sax" }
    ],
    seed: 0,
    currency: { code: "USD", exponent: 2 },
    formulaVersion: DEMO_FORMULA,
    input: {
      grossMinor: 1e4,
      tipsMinor: 0,
      expenses: [],
      members: [
        { memberId: "rail-a", weight: 1 },
        { memberId: "rail-b", weight: 1 }
      ],
      cut: { kind: "fixed", valueMinor: 1e3 },
      tipsRule: "equal"
    },
    expectedOutcome: "success"
  };
  var sfPercentLeaderCut = {
    id: "sf-percent-leader-cut",
    tag: "percent_cut",
    description: "Synthetic demo: fifty percent leader share on post-expense base using basis points.",
    meta: {
      bandName: "Aurora Finch Ensemble",
      venueName: "Summit Finch Theater",
      gigLabel: "Dawn Chorus Rehearsal Live",
      dateIso: "2026-06-01"
    },
    members: [
      { memberId: "finch-a", displayName: "Luma Finch", role: "violin" },
      { memberId: "finch-b", displayName: "Orion Finch", role: "cello" }
    ],
    seed: 0,
    currency: { code: "USD", exponent: 2 },
    formulaVersion: DEMO_FORMULA,
    input: {
      grossMinor: 1e4,
      tipsMinor: 0,
      expenses: [1e3],
      members: [
        { memberId: "finch-a", weight: 1 },
        { memberId: "finch-b", weight: 1 }
      ],
      cut: { kind: "percent", basisPoints: 5e3 },
      tipsRule: "equal"
    },
    expectedOutcome: "success"
  };
  var sfExtraShareCut = {
    id: "sf-extra-share-leader",
    tag: "extra_share_cut",
    description: "Synthetic demo: leader extra-share weighting in the augmented largest-remainder pass.",
    meta: {
      bandName: "Pine Echo Duo",
      venueName: "Echo Pines Lodge",
      gigLabel: "Forest Resonance Night",
      dateIso: "2026-02-22"
    },
    members: [
      { memberId: "echo-a", displayName: "Fern Echo", role: "mandolin" },
      { memberId: "echo-b", displayName: "Briar Echo", role: "banjo" }
    ],
    seed: 5,
    currency: { code: "USD", exponent: 2 },
    formulaVersion: DEMO_FORMULA,
    input: {
      grossMinor: 6e3,
      tipsMinor: 0,
      expenses: [600],
      members: [
        { memberId: "echo-a", weight: 1 },
        { memberId: "echo-b", weight: 1 }
      ],
      cut: { kind: "extra_share", shares: 2 },
      tipsRule: "equal"
    },
    expectedOutcome: "success"
  };
  var sfTipsEqual = {
    id: "sf-tips-equal-split",
    tag: "tips",
    description: "Synthetic demo: tip jar allocated equally across roster alongside base shares.",
    meta: {
      bandName: "Silver Harbor Sextet",
      venueName: "Harbor Lantern Pier",
      gigLabel: "Tidepool Encore",
      dateIso: "2026-07-09"
    },
    members: [
      { memberId: "harbor-a", displayName: "Cove Silver", role: "trumpet" },
      { memberId: "harbor-b", displayName: "Reed Silver", role: "clarinet" }
    ],
    seed: 0,
    currency: { code: "USD", exponent: 2 },
    formulaVersion: DEMO_FORMULA,
    input: {
      grossMinor: 1e3,
      tipsMinor: 300,
      expenses: [],
      members: [
        { memberId: "harbor-a", weight: 1 },
        { memberId: "harbor-b", weight: 1 }
      ],
      cut: { kind: "fixed", valueMinor: 0 },
      tipsRule: "equal"
    },
    expectedOutcome: "success"
  };
  var sfDeficitScenario = {
    id: "sf-deficit-shortfall",
    tag: "deficit",
    description: "Synthetic demo: expenses plus fixed leader cut exceed the distributable base pool.",
    meta: {
      bandName: "Cinder Atlas Trio",
      venueName: "Atlas Cinder Studio",
      gigLabel: "Shortfall Illustration Set",
      dateIso: "2026-01-15"
    },
    members: [
      { memberId: "atlas-a", displayName: "Ember Atlas", role: "piano" },
      { memberId: "atlas-b", displayName: "Ash Atlas", role: "upright bass" }
    ],
    seed: 0,
    currency: { code: "USD", exponent: 2 },
    formulaVersion: DEMO_FORMULA,
    input: {
      grossMinor: 1e3,
      tipsMinor: 0,
      expenses: [600],
      members: [
        { memberId: "atlas-a", weight: 1 },
        { memberId: "atlas-b", weight: 1 }
      ],
      cut: { kind: "fixed", valueMinor: 500 },
      tipsRule: "equal"
    },
    expectedOutcome: "deficit"
  };
  var sfZeroWeights = {
    id: "sf-zero-weights-equal",
    tag: "zero_weights",
    description: "Synthetic demo: all roster weights zero triggers equal division of distributable base.",
    meta: {
      bandName: "Quartz Meadow Band",
      venueName: "Meadow Quartz Barn",
      gigLabel: "Equal Weight Fallback",
      dateIso: "2026-08-20"
    },
    members: [
      { memberId: "meadow-a", displayName: "Flint Meadow", role: "rhythm" },
      { memberId: "meadow-b", displayName: "Slate Meadow", role: "lead" }
    ],
    seed: 0,
    currency: { code: "USD", exponent: 2 },
    formulaVersion: DEMO_FORMULA,
    input: {
      grossMinor: 1e4,
      tipsMinor: 0,
      expenses: [],
      members: [
        { memberId: "meadow-a", weight: 0 },
        { memberId: "meadow-b", weight: 0 }
      ],
      cut: { kind: "fixed", valueMinor: 0 },
      tipsRule: "equal"
    },
    expectedOutcome: "success"
  };
  var sfJpyExponent = {
    id: "sf-jpy-whole-yen",
    tag: "non_usd_exponent",
    description: "Synthetic demo: Japanese yen whole-minor exponent with a two-member weighted split.",
    meta: {
      bandName: "Neon Kite Orchestra",
      venueName: "Kite Neon Garden",
      gigLabel: "Whole-Yen Showcase",
      dateIso: "2026-09-11"
    },
    members: [
      { memberId: "kite-a", displayName: "Haru Kite", role: "shamisen" },
      { memberId: "kite-b", displayName: "Sora Kite", role: "taiko" }
    ],
    seed: 0,
    currency: { code: "JPY", exponent: 0 },
    formulaVersion: DEMO_FORMULA,
    input: {
      grossMinor: 5e4,
      tipsMinor: 0,
      expenses: [],
      members: [
        { memberId: "kite-a", weight: 2 },
        { memberId: "kite-b", weight: 1 }
      ],
      cut: { kind: "fixed", valueMinor: 0 },
      tipsRule: "equal"
    },
    expectedOutcome: "success"
  };
  var SYNTHETIC_FIXTURES = [
    sfSimpleGrossUsd,
    sfExpensesFirst,
    sfFixedLeaderCut,
    sfPercentLeaderCut,
    sfExtraShareCut,
    sfTipsEqual,
    sfDeficitScenario,
    sfZeroWeights,
    sfJpyExponent
  ];
  var DEFAULT_SYNTHETIC_FIXTURE_ID = sfSimpleGrossUsd.id;
  function listSyntheticFixtures() {
    return SYNTHETIC_FIXTURES;
  }

  // lib/splitEngine/largestRemainder.ts
  function rotate(index, seed, n) {
    const s = seed >>> 0;
    return (index + s) % n;
  }
  function needsBigInt(total, weights) {
    for (const w of weights) {
      if (total !== 0 && w.weight !== 0 && total * w.weight > Number.MAX_SAFE_INTEGER) {
        return true;
      }
    }
    return false;
  }
  function largestRemainder(total, weights, seed) {
    const n = weights.length;
    if (n === 0) {
      return {};
    }
    const W = weights.reduce((sum, w) => sum + w.weight, 0);
    if (W <= 0) {
      throw new Error("largestRemainder requires positive total weight");
    }
    const useBigInt = needsBigInt(total, weights);
    const floors = new Array(n).fill(0);
    const remainders = new Array(n);
    if (useBigInt) {
      const totalB = BigInt(total);
      const WB = BigInt(W);
      for (let i = 0; i < n; i++) {
        const wi = BigInt(weights[i].weight);
        const product = totalB * wi;
        floors[i] = Number(product / WB);
        remainders[i] = product % WB;
      }
    } else {
      for (let i = 0; i < n; i++) {
        const wi = weights[i].weight;
        floors[i] = Math.floor(total * wi / W);
        remainders[i] = total * wi % W;
      }
    }
    const allocated = floors.reduce((a, b) => a + b, 0);
    const remainderUnits = total - allocated;
    const indices = weights.map((_, i) => i);
    indices.sort((a, b) => {
      const remA = remainders[a];
      const remB = remainders[b];
      if (remA !== remB) {
        if (typeof remA === "bigint" || typeof remB === "bigint") {
          const bigA = typeof remA === "bigint" ? remA : BigInt(remA);
          const bigB = typeof remB === "bigint" ? remB : BigInt(remB);
          if (bigB > bigA) return 1;
          if (bigB < bigA) return -1;
          return 0;
        }
        return remB - remA;
      }
      return rotate(a, seed, n) - rotate(b, seed, n);
    });
    const out = {};
    for (let i = 0; i < n; i++) {
      out[weights[i].memberId] = floors[i];
    }
    for (let k = 0; k < remainderUnits; k++) {
      const idx = indices[k];
      const id = weights[idx].memberId;
      out[id] = out[id] + 1;
    }
    return out;
  }

  // lib/splitEngine/equalDivision.ts
  function equalDivision(total, members, seed) {
    const unitWeights = members.map((m) => ({ memberId: m.memberId, weight: 1 }));
    return largestRemainder(total, unitWeights, seed);
  }

  // lib/splitEngine/allocateTips.ts
  function allocateTips(tipsMinor, tipsRule, members, seed) {
    if (tipsMinor === 0) {
      const zero = {};
      for (const m of members) {
        zero[m.memberId] = 0;
      }
      return zero;
    }
    if (tipsRule === "equal") {
      const unitWeights = members.map((m) => ({ memberId: m.memberId, weight: 1 }));
      return largestRemainder(tipsMinor, unitWeights, seed);
    }
    const weightSum = members.reduce((s, m) => s + m.weight, 0);
    if (weightSum === 0) {
      return equalDivision(tipsMinor, members, seed);
    }
    return largestRemainder(tipsMinor, members, seed);
  }

  // lib/splitEngine/computeCut.ts
  function computeCut(cut, postExpenseBase) {
    switch (cut.kind) {
      case "fixed":
        return cut.valueMinor;
      case "percent":
        return Math.floor(postExpenseBase * cut.basisPoints / 1e4);
      case "extra_share":
        throw new Error("extra_share cut is allocated via augmented largestRemainder, not computeCut");
    }
  }

  // lib/splitEngine/validateInput.ts
  var CURRENCY_ALLOWLIST = {
    USD: 2,
    EUR: 2,
    JPY: 0,
    BHD: 3
  };
  var MAX_MEMBERS = 50;
  function isIntegerMinor(value) {
    return Number.isInteger(value);
  }
  function invalid(field, reason) {
    return { kind: "invalid_input", field, reason };
  }
  function validateInput(input, currency) {
    if (!isIntegerMinor(input.grossMinor) || input.grossMinor < 0) {
      return invalid("grossMinor", "must be a non-negative integer");
    }
    if (!isIntegerMinor(input.tipsMinor) || input.tipsMinor < 0) {
      return invalid("tipsMinor", "must be a non-negative integer");
    }
    if (input.tipsMinor > input.grossMinor) {
      return invalid("tipsMinor", "must not exceed grossMinor");
    }
    for (let i = 0; i < input.expenses.length; i++) {
      const e = input.expenses[i];
      if (!isIntegerMinor(e) || e < 0) {
        return invalid(`expenses[${i}]`, "must be a non-negative integer");
      }
    }
    if (input.members.length === 0) {
      return invalid("members", "roster must contain at least one member");
    }
    if (input.members.length > MAX_MEMBERS) {
      return invalid("members", `roster must not exceed ${MAX_MEMBERS} members`);
    }
    const seen = /* @__PURE__ */ new Set();
    for (let i = 0; i < input.members.length; i++) {
      const m = input.members[i];
      if (!m.memberId || typeof m.memberId !== "string") {
        return invalid(`members[${i}].memberId`, "required");
      }
      if (seen.has(m.memberId)) {
        return invalid(`members[${i}].memberId`, "must be unique");
      }
      seen.add(m.memberId);
      if (!Number.isInteger(m.weight) || m.weight < 0) {
        return invalid(`members[${i}].weight`, "must be a non-negative integer");
      }
    }
    if (!(currency.exponent === 0 || currency.exponent === 2 || currency.exponent === 3)) {
      return invalid("currency.exponent", "must be 0, 2, or 3");
    }
    const allowedExponent = CURRENCY_ALLOWLIST[currency.code];
    if (allowedExponent === void 0) {
      return invalid("currency.code", "unsupported currency code for showcase");
    }
    if (currency.exponent !== allowedExponent) {
      return invalid("currency.exponent", "does not match currency code");
    }
    switch (input.cut.kind) {
      case "fixed":
        if (!isIntegerMinor(input.cut.valueMinor) || input.cut.valueMinor < 0) {
          return invalid("cut.valueMinor", "must be a non-negative integer");
        }
        break;
      case "percent":
        if (!Number.isInteger(input.cut.basisPoints)) {
          return invalid("cut.basisPoints", "must be an integer");
        }
        if (input.cut.basisPoints < 0 || input.cut.basisPoints > 1e4) {
          return invalid("cut.basisPoints", "must be between 0 and 10000 inclusive");
        }
        break;
      case "extra_share":
        if (!Number.isInteger(input.cut.shares) || input.cut.shares < 0) {
          return invalid("cut.shares", "must be a non-negative integer");
        }
        break;
    }
    if (input.tipsRule !== "equal" && input.tipsRule !== "by_weight") {
      return invalid("tipsRule", "must be equal or by_weight");
    }
    return null;
  }

  // lib/shared/result.ts
  var Ok = (value) => ({ ok: true, value });
  var Err = (error) => ({ ok: false, error });

  // lib/splitEngine/types.ts
  var ENGINE_VERSION = "eng-1.0.0";
  var SNAPSHOT_PAYLOAD_VERSION = 1;
  var LEADER_CUT_MEMBER_ID = "__leader_cut__";

  // lib/splitEngine/computeSplit.ts
  function assertReconciliation(breakdown, grossMinor) {
    const baseSum = breakdown.lines.reduce((s, l) => s + l.baseShareMinor, 0);
    const tipsSum = breakdown.lines.reduce((s, l) => s + l.tipsShareMinor, 0);
    const total = baseSum + breakdown.cutMinor + breakdown.expensesMinor + tipsSum;
    if (total !== grossMinor) {
      throw new Error(
        `G-1 reconciliation failed: ${total} !== ${grossMinor}`
      );
    }
  }
  function computeSplit(input, seed, currency, formulaVersion) {
    const validationError = validateInput(input, currency);
    if (validationError) {
      return Err(validationError);
    }
    const basePool = input.grossMinor - input.tipsMinor;
    const expensesMinor = input.expenses.reduce((s, e) => s + e, 0);
    const fixedCut = input.cut.kind === "fixed" ? input.cut.valueMinor : 0;
    if (expensesMinor + fixedCut > basePool) {
      return Err({
        kind: "deficit",
        message: "expenses plus fixed cut exceed base pool",
        basePoolMinor: basePool,
        requiredMinor: expensesMinor + fixedCut
      });
    }
    const postExpenseBase = basePool - expensesMinor;
    let cutMinor;
    let baseShares;
    if (input.cut.kind === "extra_share") {
      const augmented = [
        ...input.members,
        {
          memberId: LEADER_CUT_MEMBER_ID,
          weight: input.cut.shares
        }
      ];
      const alloc = largestRemainder(postExpenseBase, augmented, seed);
      cutMinor = alloc[LEADER_CUT_MEMBER_ID] ?? 0;
      baseShares = {};
      for (const m of input.members) {
        baseShares[m.memberId] = alloc[m.memberId] ?? 0;
      }
    } else {
      cutMinor = computeCut(input.cut, postExpenseBase);
      const distributable = postExpenseBase - cutMinor;
      const weightSum = input.members.reduce((s, m) => s + m.weight, 0);
      baseShares = weightSum === 0 ? equalDivision(distributable, input.members, seed) : largestRemainder(distributable, input.members, seed);
    }
    const tipsShares = allocateTips(
      input.tipsMinor,
      input.tipsRule,
      input.members,
      seed
    );
    const lines = input.members.map((m) => {
      const baseShareMinor = baseShares[m.memberId] ?? 0;
      const tipsShareMinor = tipsShares[m.memberId] ?? 0;
      return {
        memberId: m.memberId,
        baseShareMinor,
        tipsShareMinor,
        totalMinor: baseShareMinor + tipsShareMinor
      };
    });
    const partial = {
      expensesMinor,
      cutMinor,
      lines,
      formulaVersion,
      engineVersion: ENGINE_VERSION,
      payloadSchemaVersion: SNAPSHOT_PAYLOAD_VERSION
    };
    assertReconciliation(partial, input.grossMinor);
    return Ok({
      ...partial,
      reconciled: true
    });
  }

  // src/calculatorShell/formatMinor.ts
  function formatMinor(minor, currency) {
    const { code, exponent } = currency;
    if (exponent === 0) {
      return `${minor.toLocaleString("en-US")} ${code}`;
    }
    const major = minor / Math.pow(10, exponent);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
      minimumFractionDigits: exponent,
      maximumFractionDigits: exponent
    }).format(major);
  }

  // src/calculatorShell/computeFromFixture.ts
  function runFixtureCalculation(fixture) {
    const result = computeSplit(
      fixture.input,
      fixture.seed,
      fixture.currency,
      fixture.formulaVersion
    );
    const base = {
      fixtureId: fixture.id,
      meta: fixture.meta
    };
    if (!result.ok) {
      if (result.error.kind === "deficit") {
        const panel2 = {
          message: result.error.message,
          basePoolDisplay: formatMinor(
            result.error.basePoolMinor,
            fixture.currency
          ),
          requiredDisplay: formatMinor(
            result.error.requiredMinor,
            fixture.currency
          )
        };
        return { status: "deficit", ...base, error: result.error, panel: panel2 };
      }
      const panel = {
        field: result.error.field,
        reason: result.error.reason
      };
      return {
        status: "invalid_input",
        ...base,
        error: result.error,
        panel
      };
    }
    const breakdown = result.value;
    const nameById = new Map(
      fixture.members.map((m) => [m.memberId, m])
    );
    const rows = breakdown.lines.map((line) => {
      const member = nameById.get(line.memberId);
      return {
        memberId: line.memberId,
        displayName: member?.displayName ?? line.memberId,
        role: member?.role,
        baseDisplay: formatMinor(line.baseShareMinor, fixture.currency),
        tipsDisplay: formatMinor(line.tipsShareMinor, fixture.currency),
        totalDisplay: formatMinor(line.totalMinor, fixture.currency)
      };
    });
    const distributedMinor = breakdown.lines.reduce((s, l) => s + l.totalMinor, 0) + breakdown.cutMinor + breakdown.expensesMinor;
    const totals = {
      grossDisplay: formatMinor(fixture.input.grossMinor, fixture.currency),
      tipsDisplay: formatMinor(fixture.input.tipsMinor, fixture.currency),
      expensesDisplay: formatMinor(breakdown.expensesMinor, fixture.currency),
      cutDisplay: formatMinor(breakdown.cutMinor, fixture.currency),
      distributedDisplay: formatMinor(distributedMinor, fixture.currency),
      reconciled: breakdown.reconciled
    };
    return {
      status: "success",
      ...base,
      breakdown,
      rows,
      totals
    };
  }

  // src/calculatorShell/buildPageModel.ts
  function fixtureLabel(description, bandName) {
    const short = description.replace(/^Synthetic demo:\s*/i, "");
    return `${bandName} \u2014 ${short}`;
  }
  function buildFixtureSummaries() {
    return listSyntheticFixtures().map((f) => ({
      id: f.id,
      label: fixtureLabel(f.description, f.meta.bandName)
    }));
  }
  function buildPageModel(selectedFixtureId = DEFAULT_SYNTHETIC_FIXTURE_ID) {
    const fixtures = buildFixtureSummaries();
    const fixture = listSyntheticFixtures().find((f) => f.id === selectedFixtureId) ?? listSyntheticFixtures().find((f) => f.id === DEFAULT_SYNTHETIC_FIXTURE_ID);
    return {
      fixtures,
      selectedFixtureId: fixture.id,
      state: runFixtureCalculation(fixture)
    };
  }

  // src/calculatorShell/claimSafeCopy.ts
  var CLAIM_SAFE_FOOTER_LINES = [
    "Calculate-only demonstration: outputs are computed splits for review, not executed payments.",
    "Synthetic demo scenarios only; amounts and band names are illustrative fixtures, not live gigs.",
    "No money movement, banking, wallets, custody, or in-app settlement.",
    "Not tax, legal, financial, or investment advice. Review outcomes with qualified professionals for your situation."
  ];
  var CLAIM_SAFE_FOOTER_HTML = CLAIM_SAFE_FOOTER_LINES.map(
    (line) => `<p class="gbf-caveat">${escapeHtml(line)}</p>`
  ).join("\n");
  function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // src/calculatorShell/renderShowcaseHtml.ts
  function esc(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var SHOWCASE_CSS = `
:root {
  --gbf-bg: #f3f5f7;
  --gbf-card: #ffffff;
  --gbf-ink: #121722;
  --gbf-text: #26303d;
  --gbf-muted: #667381;
  --gbf-line: #d8dee6;
  --gbf-teal: #11756f;
  --gbf-blue: #2f5f98;
  --gbf-gold: #b7791f;
  --gbf-red: #ad3f32;
  --gbf-ok-bg: #e6f4ef;
  --gbf-ok: #116149;
  --gbf-warn-bg: #fff5e6;
  --gbf-warn: #8a4b12;
  --gbf-shadow: 0 18px 45px rgba(18, 23, 34, 0.11);
}
* { box-sizing: border-box; }
body.gbf-showcase {
  margin: 0;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  background: linear-gradient(180deg, #e8edf2 0, var(--gbf-bg) 340px);
  color: var(--gbf-text);
  line-height: 1.45;
}
.gbf-wrap {
  width: min(1160px, calc(100% - 32px));
  margin: 0 auto;
  padding: 24px 0 40px;
}
.gbf-header {
  display: grid;
  gap: 22px;
  padding: 24px;
  border: 1px solid rgba(18, 23, 34, 0.08);
  border-radius: 8px;
  background: var(--gbf-card);
  box-shadow: var(--gbf-shadow);
}
.gbf-brand-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.gbf-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.gbf-mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 8px;
  background: var(--gbf-ink);
  color: #ffffff;
  font-weight: 800;
  letter-spacing: 0;
}
.gbf-eyebrow {
  margin: 0 0 2px;
  color: var(--gbf-teal);
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: uppercase;
}
.gbf-header h1 {
  font-size: clamp(2rem, 5vw, 4.4rem);
  line-height: 0.95;
  margin: 0;
  color: var(--gbf-ink);
  letter-spacing: 0;
}
.gbf-meta { color: var(--gbf-muted); font-size: 0.95rem; }
.gbf-status-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.gbf-pill {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--gbf-line);
  background: #f8fafb;
  color: var(--gbf-text);
  font-size: 0.8rem;
  font-weight: 700;
}
.gbf-pill--teal { border-color: #addbd5; color: var(--gbf-teal); background: #eefaf8; }
.gbf-pill--gold { border-color: #efd09c; color: var(--gbf-gold); background: #fff8ea; }
.gbf-shell {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  margin-top: 18px;
}
.gbf-panel {
  border: 1px solid var(--gbf-line);
  border-radius: 8px;
  background: var(--gbf-card);
  box-shadow: 0 10px 28px rgba(18, 23, 34, 0.07);
}
.gbf-panel-pad { padding: 18px; }
.gbf-selector { margin: 0; }
.gbf-selector label {
  display: block;
  color: var(--gbf-ink);
  font-weight: 800;
  margin-bottom: 0.45rem;
}
.gbf-selector-note {
  margin: 0 0 0.8rem;
  color: var(--gbf-muted);
  font-size: 0.9rem;
}
.gbf-current-scenario {
  display: none;
  margin: 0 0 0.55rem;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #d5dee8;
  background: #f8fafb;
  color: var(--gbf-ink);
  font-size: 0.9rem;
  font-weight: 750;
}
.gbf-selector select {
  width: 100%;
  max-width: 100%;
  padding: 0.75rem 0.85rem;
  border: 1px solid #aeb8c4;
  border-radius: 8px;
  background: #ffffff;
  color: var(--gbf-ink);
  font-size: 1rem;
}
.gbf-totals {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
}
.gbf-total-card {
  min-height: 92px;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid var(--gbf-line);
  background: #fbfcfd;
}
.gbf-total-card.is-primary {
  background: #eef7f5;
  border-color: #afd9d2;
}
.gbf-totals dt {
  font-size: 0.76rem;
  color: var(--gbf-muted);
  font-weight: 800;
  margin: 0 0 8px;
  text-transform: uppercase;
}
.gbf-totals dd {
  margin: 0;
  color: var(--gbf-ink);
  font-size: 1.35rem;
  font-weight: 850;
}
.gbf-reconcile {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--gbf-ok-bg);
  border: 1px solid #b8dcc8;
  color: var(--gbf-ok);
  padding: 12px 14px;
  border-radius: 8px;
  margin: 1rem 0;
  font-weight: 800;
}
.gbf-reconcile::before {
  content: "";
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--gbf-ok);
  flex: 0 0 auto;
}
.gbf-table-wrap { overflow-x: auto; }
table.gbf-payouts {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: var(--gbf-card);
  border-radius: 8px;
  border: 1px solid var(--gbf-line);
  font-size: 0.95rem;
  overflow: hidden;
}
table.gbf-payouts th,
table.gbf-payouts td {
  padding: 0.78rem 0.9rem;
  text-align: left;
  border-bottom: 1px solid #e2e6ea;
}
table.gbf-payouts th {
  background: #eef2f6;
  color: var(--gbf-muted);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0;
}
table.gbf-payouts td:last-child {
  color: var(--gbf-ink);
  font-weight: 800;
}
.gbf-versions {
  font-size: 0.85rem;
  color: var(--gbf-muted);
  margin: 1rem 0 0;
}
.gbf-panel-warn {
  background: var(--gbf-warn-bg);
  border: 1px solid #e8c9a0;
  color: var(--gbf-warn);
  padding: 1rem 1.1rem;
  border-radius: 8px;
  margin: 0;
}
.gbf-caveats {
  padding: 14px 18px;
  border: 1px solid var(--gbf-line);
  border-radius: 8px;
  background: #ffffff;
  font-size: 0.84rem;
  color: var(--gbf-muted);
}
.gbf-caveat { margin: 0.35rem 0; }
.gbf-aside {
  display: grid;
  gap: 12px;
  align-content: start;
}
.gbf-proof-card {
  padding: 16px;
  border-radius: 8px;
  border: 1px solid var(--gbf-line);
  background: #ffffff;
}
.gbf-proof-card h2 {
  margin: 0 0 10px;
  color: var(--gbf-ink);
  font-size: 1rem;
}
.gbf-proof-card ul {
  margin: 0;
  padding-left: 1.1rem;
  color: var(--gbf-muted);
}
.gbf-proof-card li { margin: 0.45rem 0; }
@media (min-width: 640px) {
  .gbf-totals { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 960px) {
  .gbf-wrap { padding: 32px 0 48px; }
  .gbf-header { padding: 30px; }
  .gbf-shell { grid-template-columns: minmax(0, 2fr) 340px; align-items: start; }
  table.gbf-payouts { font-size: 1rem; }
}
@media (max-width: 520px) {
  .gbf-current-scenario { display: block; }
  .gbf-selector select { font-size: 0.92rem; }
  .gbf-header h1 { font-size: 2rem; line-height: 1.02; }
}
`;
  function ensureShowcaseStyles(doc = document) {
    if (doc.getElementById("gbf-showcase-css")) return;
    const style = doc.createElement("style");
    style.id = "gbf-showcase-css";
    style.textContent = SHOWCASE_CSS;
    doc.head.appendChild(style);
  }
  function renderMetaHeader(model) {
    const { meta } = model.state;
    return `
<header class="gbf-header">
  <div class="gbf-brand-row">
    <div class="gbf-brand">
      <span class="gbf-mark" aria-hidden="true">GBF</span>
      <div>
        <p class="gbf-eyebrow">Governed Band Finance</p>
        <p class="gbf-meta">${esc(meta.venueName)} | ${esc(meta.gigLabel)} | ${esc(meta.dateIso)}</p>
      </div>
    </div>
    <div class="gbf-status-row" aria-label="Showcase status">
      <span class="gbf-pill gbf-pill--teal">Deterministic split engine</span>
      <span class="gbf-pill gbf-pill--gold">Evidence gated</span>
    </div>
  </div>
  <h1>${esc(meta.bandName)}</h1>
</header>`;
  }
  function renderSelector(model) {
    const selected = model.fixtures.find((f) => f.id === model.selectedFixtureId);
    const options = model.fixtures.map(
      (f) => `<option value="${esc(f.id)}"${f.id === model.selectedFixtureId ? " selected" : ""}>${esc(f.label)}</option>`
    ).join("\n");
    return `
<div class="gbf-selector">
  <label for="gbf-fixture-select">Scenario</label>
  <p class="gbf-selector-note">Synthetic fixtures exercise expenses, leader cuts, tips, shortfalls, zero weights, and non-USD currency exponents.</p>
  <p class="gbf-current-scenario">${esc(selected?.label ?? "")}</p>
  <select id="gbf-fixture-select" name="fixture" aria-label="Synthetic fixture scenario">${options}</select>
</div>`;
  }
  function renderSuccessBody(model) {
    const { state } = model;
    if (state.status !== "success") return "";
    const rows = state.rows.map(
      (r) => `
<tr>
  <td>${esc(r.displayName)}${r.role ? ` <span class="gbf-meta">(${esc(r.role)})</span>` : ""}</td>
  <td>${esc(r.baseDisplay)}</td>
  <td>${esc(r.tipsDisplay)}</td>
  <td>${esc(r.totalDisplay)}</td>
</tr>`
    ).join("");
    return `
<section class="gbf-totals" aria-label="Waterfall totals">
  <div class="gbf-total-card is-primary"><dt>Gross</dt><dd>${esc(state.totals.grossDisplay)}</dd></div>
  <div class="gbf-total-card"><dt>Tips</dt><dd>${esc(state.totals.tipsDisplay)}</dd></div>
  <div class="gbf-total-card"><dt>Expenses</dt><dd>${esc(state.totals.expensesDisplay)}</dd></div>
  <div class="gbf-total-card"><dt>Leader cut</dt><dd>${esc(state.totals.cutDisplay)}</dd></div>
  <div class="gbf-total-card is-primary"><dt>Distributed total</dt><dd>${esc(state.totals.distributedDisplay)}</dd></div>
</section>
<div class="gbf-reconcile" role="status" data-reconciled="true">Reconciliation: totals match gross (${esc(state.totals.grossDisplay)}) - engine reconciled.</div>
<div class="gbf-table-wrap">
  <table class="gbf-payouts">
    <thead>
      <tr><th>Member</th><th>Base</th><th>Tips</th><th>Total</th></tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
</div>
<p class="gbf-versions">Engine ${esc(state.breakdown.engineVersion)} | Formula ${esc(state.breakdown.formulaVersion)} | Payload schema v${state.breakdown.payloadSchemaVersion}</p>`;
  }
  function renderDeficitBody(model) {
    const { state } = model;
    if (state.status !== "deficit") return "";
    return `
<div class="gbf-panel-warn" role="alert">
  <p><strong>Deficit:</strong> ${esc(state.panel.message)}</p>
  <p>Base pool: ${esc(state.panel.basePoolDisplay)} | Required: ${esc(state.panel.requiredDisplay)}</p>
</div>`;
  }
  function renderInvalidBody(model) {
    const { state } = model;
    if (state.status !== "invalid_input") return "";
    return `
<div class="gbf-panel-warn" role="alert">
  <p><strong>Invalid input</strong> (${esc(state.panel.field)}): ${esc(state.panel.reason)}</p>
</div>`;
  }
  function renderMainContent(model) {
    return renderMetaHeader(model) + renderSelector(model) + (model.state.status === "success" ? renderSuccessBody(model) : model.state.status === "deficit" ? renderDeficitBody(model) : renderInvalidBody(model));
  }
  function renderProofAside() {
    return `<aside class="gbf-aside" aria-label="Governance proof">
  <div class="gbf-proof-card">
    <h2>Proof Surface</h2>
    <ul>
      <li>Integer minor-unit math</li>
      <li>Browser integration regression</li>
      <li>Claim-safe public caveats</li>
    </ul>
  </div>
  <footer class="gbf-caveats" aria-label="Claim-safe caveats">
    ${CLAIM_SAFE_FOOTER_HTML}
  </footer>
</aside>`;
  }
  function renderShowcaseFragment(model) {
    return `<div class="gbf-shell">
    <section class="gbf-panel gbf-panel-pad" aria-label="Calculator workspace">
      ${renderMainContent(model)}
    </section>
    ${renderProofAside()}
  </div>`;
  }

  // src/calculatorShell/showcaseClient.ts
  function mount() {
    ensureShowcaseStyles();
    const root = document.getElementById("gbf-root");
    if (!root) return;
    const render = (fixtureId) => {
      const model = buildPageModel(fixtureId);
      root.innerHTML = renderShowcaseFragment(model);
      const select = document.getElementById(
        "gbf-fixture-select"
      );
      if (select) {
        select.addEventListener("change", () => {
          render(select.value);
        });
      }
    };
    render(buildPageModel().selectedFixtureId);
  }
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mount);
    } else {
      mount();
    }
  }
})();
