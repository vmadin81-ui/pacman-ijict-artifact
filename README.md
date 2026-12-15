# Structural evolution and equivalence-preserving optimization of a browser-based application

Research artifact accompanying the IJICT manuscript by Vladimir A. Madin (ORCID: https://orcid.org/0000-0001-6397-8274). The manuscript is in preparation. No article DOI has been assigned.

## Contents

| Path | Files | Description |
|---|---:|---|
| `versions/` | 12 | Historical HTML implementations, v0.06–v1.0 |
| `experiments/` | 7 | Experimental implementations, including rejected alternatives |
| `tools/` | 36 | Benchmark and regression scripts |
| `research/ijict/scripts/` | 14 | Research protocols and analysis scripts E1–E4 |
| `metrics/` | 25 | Original JSON reports, including all 15 historical replay inputs |
| `tables/` | 3 | Full-precision publication tables |
| `data/E1/` | 3 | Archived CI descriptive statistics, contrasts and pairs |
| `data/E2/` | 4 | Local search statistics, contrasts, pairs and preparation costs |
| `data/E3/` | 5 | Local rendering statistics, contrasts, pairs, cache costs and visual counts |
| `data/E4/` | 1 | Structural metrics for 12 versions |
| `data/E2-CI/` | 4 | Subsequent autonomous CI search measurements |
| `data/E3-CI/` | 5 | Subsequent autonomous CI rendering and visual validation counts |
| `package.json`, `package-lock.json`, `requirements.txt` | 3 | Pinned dependencies |

The 25 CSV files in `data/` and `tables/` are documented in [manifest.json](manifest.json) with Git blob SHA-1 identifiers and sizes. The nine subsequent CI CSV files were extracted from the accepted private rc.3 archive and checked against its SHA-256 manifest, as documented in the original deposit. The public package now includes historical implementations, scripts and selected original reports in addition to those CSV files. The CSV manifest covers only the CSV deposit. [historical-manifest.json](historical-manifest.json) records the exact upstream blob IDs for 12 frozen HTML sources and 15 historical replay inputs. Run `node tools/verify_artifact.cjs` to check all 52 archived files.

## Reproduction and verification

See [REPRODUCIBILITY.md](REPRODUCIBILITY.md) for environment requirements, commands, expected checks and limitations. The public package permits inspection of reported data, reanalysis of the archived E1 timing reports, and inspection and attempted reruns of the included E2/E3 protocols. The public package includes the historical replay inputs and allows E4 source verification against the frozen upstream manifest without the private Git history. It does not include every E2/E3 original raw-data directory used by the publication scripts, or the private Git object needed by the original PowerShell E4 audit. A packaging check verified all 52 manifested files and reproduced the three E1 CSVs byte for byte. A full end-to-end rerun from this public checkout has not been independently validated.

Local and CI measurements must not be pooled. Ratios of medians differ from medians of paired ratios. Bootstrap intervals are conditional descriptive estimates. Rendering microbenchmarks do not measure displayed application FPS. Structural metrics do not directly measure maintainability. Agreement of tested outputs does not prove full program equivalence. No independent external replication is claimed.

## License and citation

Author-owned software is provided under [MIT](LICENSE-MIT.txt); author-owned research data and documentation under CC BY 4.0. See [LICENSE-SCOPE.md](LICENSE-SCOPE.md) for scope and third-party exclusions.

**Archived release (version 1.0.0): [10.5281/zenodo.25221400](https://doi.org/10.5281/zenodo.25221400)**. The [Zenodo record](https://zenodo.org/records/25221400) preserves the exact [GitHub release `ijict-artifact-v1.0.0`](https://github.com/vmadin81-ui/pacman-ijict-artifact/releases/tag/ijict-artifact-v1.0.0), commit `18fe47ac9387cbdbefb19ac8149cf068fead5ea1`. All 132 files in the ZIP were verified against that commit before deposit. This DOI identifies the research artifact, not the manuscript.

Suggested citation: Madin, V. A. (2026). *Structural evolution and equivalence-preserving optimization of a browser-based application: Research artifact* (Version 1.0.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25221400

For reproducibility, cite the version-specific DOI rather than the all-versions DOI. The DOI links on the default branch were added after archival; the original release and its tag are unchanged.
