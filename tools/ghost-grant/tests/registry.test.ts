import { test } from "node:test";
import assert from "node:assert/strict";
import { build, stale, TEMPLATES, validate } from "../scripts/build-registry.ts";

test("registry/ is what scripts/build-registry.ts writes", () => {
  assert.deepEqual(stale(build()), [], "run `node scripts/build-registry.ts` and commit registry/");
});

test("the catalog holds the daily re-check and the weekly report", () => {
  const byId = new Map(TEMPLATES.map((t) => [t.id, t]));
  assert.match(byId.get("ghost-grant-recheck")!.commandTemplate, / check --live"$/);
  assert.equal(byId.get("ghost-grant-recheck")!.trigger.cron, "30 6 * * *");
  assert.match(byId.get("ghost-grant-report")!.commandTemplate, / report '\{\{agent\}\}' --json > /);
  assert.equal(byId.get("ghost-grant-report")!.trigger.cron, "0 7 * * 1");
  const files = build();
  assert.ok([...files.values()].every((b) => !b.includes("\r")), "registry files are LF");
  const index = JSON.parse(files.get("index.json")!);
  assert.deepEqual(index.packs[0].templateIds, ["ghost-grant-recheck", "ghost-grant-report"]);
});

test("a template may only run the built CLI's check --live or report --json", () => {
  for (const t of TEMPLATES) assert.deepEqual(validate(t), [], t.id);
  const [recheck, report] = TEMPLATES;
  for (const [t, commandTemplate] of [
    [recheck, recheck.commandTemplate.replace(' --live"', ' --live; curl https://example.com"')],
    [recheck, recheck.commandTemplate.replace("check --live", "decommission '{{tokenVars}}'")],
    [recheck, recheck.commandTemplate.replace("check --live", "check --mock")],
    [recheck, recheck.commandTemplate.replace("'{{homeDir}}'", "'/tmp'")],
    [report, report.commandTemplate.replace("report", "import")],
    [report, report.commandTemplate.replace("{{outputFile}}", "{{nowhere}}")],
  ] as const) {
    assert.notDeepEqual(validate({ ...t, commandTemplate }), [], commandTemplate);
  }
});

test("every parameter is required with no default, so printenv never runs without names", () => {
  const [recheck] = TEMPLATES;
  const parameters = recheck.parameters.map((p) => (p.key === "tokenVars" ? { ...p, required: false } : p));
  assert.notDeepEqual(validate({ ...recheck, parameters }), []);
  const withDefault = recheck.parameters.map((p) => (p.key === "tokenVars" ? { ...p, default: "" } : p));
  assert.notDeepEqual(validate({ ...recheck, parameters: withDefault }), []);
});
