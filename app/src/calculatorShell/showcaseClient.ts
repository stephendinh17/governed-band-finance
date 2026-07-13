import { buildPageModel } from "./buildPageModel";
import { ensureShowcaseStyles, renderShowcaseFragment } from "./renderShowcaseHtml";

function mount(): void {
  ensureShowcaseStyles();
  const root = document.getElementById("gbf-root");
  if (!root) return;

  const render = (fixtureId: string) => {
    const model = buildPageModel(fixtureId);
    root.innerHTML = renderShowcaseFragment(model);
    const select = document.getElementById(
      "gbf-fixture-select"
    ) as HTMLSelectElement | null;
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