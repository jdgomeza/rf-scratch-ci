// CI policy (CONTRIBUTING.md): a pull request that changes src/ adds a line under "## Unreleased" in CHANGELOG.md.
// BASE_SHA is the pull request's base commit; outside a pull request the check passes.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const base = process.env.BASE_SHA;
if (!base) { console.log("check-changelog: no BASE_SHA (not a pull request): skipped"); process.exit(0); }
const git = (...a) => execFileSync("git", a, { encoding: "utf8" });
const changed = git("diff", "--name-only", `${base}...HEAD`).split("\n").filter(Boolean);
if (!changed.some((f) => f.startsWith("src/"))) { console.log("check-changelog: no change under src/"); process.exit(0); }
const entries = (text) => (/## Unreleased\n([\s\S]*?)(\n## |$)/.exec(text)?.[1] ?? "").split("\n").filter((l) => /^\s*[-*] \S/.test(l));
const before = entries(git("show", `${base}:CHANGELOG.md`));
const after = entries(readFileSync("CHANGELOG.md", "utf8"));
if (after.length > before.length) { console.log("check-changelog: ok"); process.exit(0); }
console.error("check-changelog: this pull request changes src/ but adds no entry under \"## Unreleased\" in CHANGELOG.md.");
console.error("Add one line describing the change, for example: - Fix parseDuration for combined units (1h30m).");
process.exit(1);
