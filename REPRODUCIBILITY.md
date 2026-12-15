# Reproduction and verification

This guide distinguishes inspection of deposited results, reanalysis of archived measurements, and new executions. It documents the preserved scripts without changing their algorithms, data or acceptance criteria. Commands were checked against the source and file inventory; a full rerun from the public repository has not been performed as part of this documentation update.

## 1. Checkout and environment

Use a fresh Git checkout of the exact publication commit and retain LF line endings (the HTML source byte hashes are checked). Replace `<COMMIT_SHA>` with the commit cited in the article or the exact selected release commit.

```sh
git -c core.autocrlf=false clone https://github.com/vmadin81-ui/pacman-ijict-artifact.git
cd pacman-ijict-artifact
git config core.autocrlf false
git checkout --detach <COMMIT_SHA>
git rev-parse HEAD
git status --porcelain
```

Original local E2/E3: Windows 10 build 19045, Intel Core i5-3340, 7.70 GiB RAM, Intel HD Graphics, Python 3.13.17, Node.js 22.23.5, Playwright 1.57.0, Chromium 143.0.7499.4 and Firefox 144.0.2, headless. The subsequent CI execution used a separate Linux environment. Hardware, OS, browser versions, power settings and background load must be recorded for any rerun; timing values are not expected to be identical.

Example setup for a POSIX shell (on Windows use the corresponding virtual-environment activation command):

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m playwright install chromium firefox
npm ci
git status --porcelain
```

Use Node.js 22 and Python 3.13, the pinned Playwright version and `package-lock.json` (TypeScript 5.8.3, ESLint 9.39.1, Prettier 3.6.2). Install required browser system libraries where applicable. Record the actual versions installed. Do not modify or normalize the archived HTML files.

## 2. Check deposited data

The manifest is limited to the 25 CSV files. From the repository root, the following Python 3 check compares byte lengths and Git blob SHA-1 values with the recorded manifest (Git blob hashes include the Git header, not just the content):

```python
import hashlib
import json
from pathlib import Path

manifest = json.loads(Path("manifest.json").read_text(encoding="utf-8"))
assert len(manifest["files"]) == manifest["csv_count"] == 25
for item in manifest["files"]:
    data = Path(item["path"]).read_bytes()
    digest = hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()
    assert len(data) == item["size"], item["path"]
    assert digest == item["git_blob_sha1"], item["path"]
print("25 CSV files verified")
```

Use `tables/table-1-structural.csv`, `tables/table-2-search.csv` and `tables/table-3-renderer.csv` to inspect the full-precision publication values. The descriptive and contrast tables in `data/E2/` and `data/E3/` support the paired bootstrap intervals and interquartile ranges. `data/E2-CI/` and `data/E3-CI/` are separate subsequent runs, not additional local observations.

The additional `historical-manifest.json` fixes the exact original upstream Git blob hashes and lengths for 12 historical HTML files and 15 replay JSON reports. Run the dependency-free check:

```sh
node tools/verify_artifact.cjs
```

## 3. New E2/E3 executions

These runners use fresh output directories and require a clean Git checkout. Run them before scripts that write tracked or untracked output inside the checkout, or use separate clean checkouts. Use output paths outside the checkout, with an existing parent and non-existing final directories. Supply the actual observed power profile and background-load descriptions; the commands do not set these conditions.

```sh
mkdir -p ../ijict-new-runs
# Replace the two example strings with observed values before execution.
python research/ijict/scripts/e2_run.py --kind local --power-profile "ACTUAL POWER PROFILE" --background-load "ACTUAL BACKGROUND LOAD" --output ../ijict-new-runs/e2
python research/ijict/scripts/e3_run.py --kind local --power-profile "ACTUAL POWER PROFILE" --background-load "ACTUAL BACKGROUND LOAD" --output ../ijict-new-runs/e3
```

In GitHub Actions use `--kind ci` instead; do not label CI measurements local. Each runner invokes its analyzer after successful measurement. To reanalyze a complete new run:

```sh
python research/ijict/scripts/e2_analyze.py ../ijict-new-runs/e2
python research/ijict/scripts/e3_analyze.py ../ijict-new-runs/e3
```

E2: two browsers, three maps, two algorithms, three implementations, 12 balanced blocks per condition; 432 timed series, 4,895,280 timed queries; 271,960 A/B and A/C comparisons. Strict route sequence, shortest-distance, legal-move, endpoint and expansion-count checks apply. E3: two browsers, three maps, two timing modes, two implementations, 12 paired blocks; 288 series, 34,560 timed frames, 720 frame pairs and 176,256,000 compared pixel positions. Strict RGBA and HUD agreement and fallback/rebuild checks apply. The checked frozen source Git blob IDs are present in the published repository. Reruns require working browser dependencies and may fail for hardware or environment reasons. Save failed diagnostics rather than discarding them. Do not overwrite archived published data.

## 4. Archived E1, checks and E4

Run in a separate scratch checkout or after E2/E3. E1 requires the five selected original timing reports in `metrics/`, all of which are present:

```sh
node research/ijict/scripts/e1_analyze.cjs
```

This writes `research/ijict/analysis/e1-*.csv`, `e1-results.json` and `e1-summary.md`. Treat generated outputs as newly derived files; compare them with the deposited E1 CSV files rather than replacing the published data.

The following are entry points to selected model/browser, campaign and source checks:

```sh
node tools/test_final_audit.cjs
python tools/test_final_browser.py
node tools/campaign_regression_v10.cjs
npm run metrics
npm run quality
```

Inspect the resulting reports and exit statuses. During packaging, a fresh local copy was checked under Node.js 24.24.0: the three regenerated E1 CSVs were byte-identical to the deposit and `node tools/test_final_audit.cjs` passed 16 checks. This was a packaging check, not a replacement for the original Node.js 22 experimental environment. The browser test targets Chromium. The campaign simulation compares registered outcomes/transitions, not full states at every step.

The E4 public-checkout command is:

```sh
node research/ijict/scripts/e4_analyze.cjs ../ijict-new-runs/e4
```

E4 continues to check the historical source inventory, exact Git blob hashes, original AST fields and pinned analyzer versions. The public version replaces only the upstream Git lookup with the exact original tree entries in `historical-manifest.json`. The private Git history is not published. The original PowerShell independent audit (`e4_independent_audit.ps1`) still requires the complete authorized source checkout. 

The original historical replay comparison inputs are now included, with unchanged Git blob IDs:

```sh
node tools/replay_history.cjs
```

The replay writes a new `metrics/historical-replay-v1.0.json` and is potentially time-consuming. Run it in a separate scratch checkout and inspect the exit status; it does not overwrite the deposited historical reports. 

The E2/E3 publication scripts reference original run directories and CI analysis summaries not all included here. They are retained for methodological transparency; they are not advertised as standalone commands for the public checkout.

## 5. Scope of verification

The recorded outcomes and publication tables can be inspected with the public materials. Some full original protocols require the complete authorized research archive. Access to additional material, where permitted, should be arranged with the author. No independent external replication is claimed. A GitHub release or a DOI does not itself establish executable completeness or reproducibility.
