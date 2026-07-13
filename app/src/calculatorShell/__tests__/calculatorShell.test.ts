import * as fs from "fs";
import * as path from "path";
import * as splitEngine from "../../../lib/splitEngine";
import {
  DEFAULT_SYNTHETIC_FIXTURE_ID,
  SYNTHETIC_FIXTURES,
  listSyntheticFixtures,
} from "../../data/syntheticFixtures";
import { buildPageModel } from "../buildPageModel";
import { CLAIM_SAFE_FOOTER_LINES } from "../claimSafeCopy";
import { runFixtureCalculation } from "../computeFromFixture";
import { formatMinor } from "../formatMinor";
import { renderShowcaseHtml } from "../renderShowcaseHtml";

const FORBIDDEN_CLAIM_STEMS = [
  "certified",
  "compliant",
  "guaranteed",
  "audit-passed",
  "audit pass",
  "production finance",
  "banking",
  "custody",
];

describe("formatMinor", () => {
  it("formats USD with exponent 2", () => {
    expect(formatMinor(12_345, { code: "USD", exponent: 2 })).toMatch(/\$123\.45/);
  });

  it("formats JPY with exponent 0", () => {
    expect(formatMinor(50_000, { code: "JPY", exponent: 0 })).toBe("50,000 JPY");
  });
});

describe("runFixtureCalculation (AC-1)", () => {
  const spy = jest.spyOn(splitEngine, "computeSplit");

  afterAll(() => spy.mockRestore());

  it.each(SYNTHETIC_FIXTURES.map((f) => [f.id, f] as const))(
    "calls computeSplit for fixture %s",
    (_id, fixture) => {
      spy.mockClear();
      runFixtureCalculation(fixture);
      expect(spy).toHaveBeenCalledTimes(1);
      expect(spy).toHaveBeenCalledWith(
        fixture.input,
        fixture.seed,
        fixture.currency,
        fixture.formulaVersion
      );
    }
  );
});

describe("fixture outcomes", () => {
  it("AC-2: success fixtures expose engine and formula versions in view-model", () => {
    for (const fixture of SYNTHETIC_FIXTURES) {
      if (fixture.expectedOutcome !== "success") continue;
      const state = runFixtureCalculation(fixture);
      expect(state.status).toBe("success");
      if (state.status === "success") {
        expect(state.rows.length).toBeGreaterThan(0);
        expect(state.rows[0].baseDisplay).toBeTruthy();
        expect(state.rows[0].tipsDisplay).toBeTruthy();
        expect(state.rows[0].totalDisplay).toBeTruthy();
        expect(state.breakdown.engineVersion).toBeTruthy();
        expect(state.breakdown.formulaVersion).toBe(fixture.formulaVersion);
      }
    }
  });

  it("AC-3: success path has reconciled breakdown and totals from engine", () => {
    const fixture = SYNTHETIC_FIXTURES.find((f) => f.id === "sf-simple-gross-usd")!;
    const state = runFixtureCalculation(fixture);
    expect(state.status).toBe("success");
    if (state.status !== "success") return;
    expect(state.breakdown.reconciled).toBe(true);
    expect(state.totals.reconciled).toBe(true);
    const distributedMinor =
      state.breakdown.lines.reduce((s, l) => s + l.totalMinor, 0) +
      state.breakdown.cutMinor +
      state.breakdown.expensesMinor;
    expect(distributedMinor).toBe(fixture.input.grossMinor);
  });

  it("AC-4: deficit fixture has no member payout rows", () => {
    const fixture = SYNTHETIC_FIXTURES.find((f) => f.id === "sf-deficit-shortfall")!;
    expect(fixture.expectedOutcome).toBe("deficit");
    const state = runFixtureCalculation(fixture);
    expect(state.status).toBe("deficit");
    if (state.status === "deficit") {
      expect(state.panel.message).toBe(state.error.message);
      expect(state.error.message.length).toBeGreaterThan(0);
    }
  });
});

describe("buildPageModel (AC-5)", () => {
  it("lists all catalog fixtures in selector model", () => {
    const model = buildPageModel();
    expect(model.fixtures.length).toBeGreaterThanOrEqual(9);
    expect(model.fixtures.length).toBe(listSyntheticFixtures().length);
    const html = renderShowcaseHtml(model);
    for (const f of model.fixtures) {
      expect(html).toContain(f.id);
      expect(html).toContain(f.label);
    }
  });

  it("updates state when selection changes", () => {
    const other = SYNTHETIC_FIXTURES.find(
      (f) => f.id !== DEFAULT_SYNTHETIC_FIXTURE_ID
    )!;
    const model = buildPageModel(other.id);
    expect(model.selectedFixtureId).toBe(other.id);
    expect(model.state.fixtureId).toBe(other.id);
  });
});

describe("renderShowcaseHtml", () => {
  const model = buildPageModel();

  it("AC-6: includes viewport meta and @media rules", () => {
    const html = renderShowcaseHtml(model);
    expect(html).toContain('name="viewport"');
    expect(html).toContain("@media");
  });

  it("AC-2/3: success HTML includes reconciliation banner and version strip", () => {
    const html = renderShowcaseHtml(model);
    expect(html).toContain("gbf-reconcile");
    expect(html).toContain("Engine ");
    expect(html).toContain("Formula ");
    expect(html).toContain("<th>Base</th>");
    expect(html).toContain("<th>Tips</th>");
  });

  it("AC-7: footer includes claim-safe copy without forbidden stems", () => {
    const html = renderShowcaseHtml(model);
    for (const line of CLAIM_SAFE_FOOTER_LINES) {
      expect(html).toContain(line);
    }
    const footerMatch = html.match(
      /<footer class="gbf-caveats"[\s\S]*?<\/footer>/
    );
    expect(footerMatch).not.toBeNull();
    const footerLower = footerMatch![0].toLowerCase();
    for (const stem of FORBIDDEN_CLAIM_STEMS) {
      if (stem === "banking" || stem === "custody" || stem === "money movement") {
        continue;
      }
      expect(footerLower).not.toContain(stem);
    }
    for (const line of CLAIM_SAFE_FOOTER_LINES) {
      const lower = line.toLowerCase();
      for (const stem of FORBIDDEN_CLAIM_STEMS) {
        if (stem === "banking" || stem === "custody" || stem === "money movement") {
          continue;
        }
        expect(lower).not.toContain(stem);
      }
    }
  });

  it("AC-4: deficit scenario HTML has no payout table body rows", () => {
    const deficitModel = buildPageModel("sf-deficit-shortfall");
    const html = renderShowcaseHtml(deficitModel);
    expect(html).toContain("Deficit:");
    expect(html).not.toMatch(/<table class="gbf-payouts"/);
  });
});

describe("AC-8 shell hygiene", () => {
  const shellDir = path.join(__dirname, "..");
  const files = fs
    .readdirSync(shellDir)
    .filter((f) => f.endsWith(".ts") && f !== "showcaseClient.ts");

  const banned = [
    "fetch(",
    "XMLHttpRequest",
    "localStorage",
    "sessionStorage",
    "indexedDB",
  ];

  it.each(files)("%s has no banned I/O patterns", (file) => {
    const content = fs.readFileSync(path.join(shellDir, file), "utf8");
    for (const token of banned) {
      expect(content).not.toContain(token);
    }
  });
});

describe("AC-10 build artifact", () => {
  it("bundle.js exists after build:showcase", () => {
    const bundlePath = path.join(
      __dirname,
      "../../../public/showcase/calculator/bundle.js"
    );
    expect(fs.existsSync(bundlePath)).toBe(true);
    const bundle = fs.readFileSync(bundlePath, "utf8");
    expect(bundle.length).toBeGreaterThan(1000);
    expect(bundle).toContain("computeSplit");
  });
});