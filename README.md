# Structural evolution and equivalence-preserving optimization of a browser-based application

Research artifact accompanying the IJICT manuscript by Vladimir A. Madin (ORCID: https://orcid.org/0000-0001-6397-8274). The manuscript is in preparation. No article DOI has been assigned.

## Contents

| Path | Files | Description |
|---|---:|---|
| `versions/` | 12 | Historical HTML implementations, v0.06–v1.0 |
| `experiments/` | 7 | Experimental implementations, including rejected alternatives |
| `tools/` | 35 | Benchmark and regression scripts |
| `research/ijict/scripts/` | 13 | Research protocols and analysis scripts E1–E4 |
| `metrics/` | 10 | Selected original JSON reports |
| `tables/` | 3 | Full-precision publication tables |
| `data/E1/` | 3 | Archived CI descriptive statistics, contrasts and pairs |
| `data/E2/` | 4 | Local search statistics, contrasts, pairs and preparation costs |
| `data/E3/` | 5 | Local rendering statistics, contrasts, pairs, cache costs and visual counts |
| `data/E4/` | 1 | Structural metrics for 12 versions |
| `data/E2-CI/` | 4 | Subsequent autonomous CI search measurements |
| `data/E3-CI/` | 5 | Subsequent autonomous CI rendering and visual validation counts |
| `package.json`, `package-lock.json`, `requirements.txt` | 3 | Pinned dependencies |

The 25 CSV files in `data/` and `tables/` are documented in [manifest.json](manifest.json) with Git blob SHA-1 identifiers and sizes. The nine subsequent CI CSV files were extracted from the accepted private rc.3 archive and checked against its SHA-256 manifest, as documented in the original deposit. The public package now includes historical implementations, scripts and selected original reports in addition to those CSV files. The manifest covers the CSV deposit only; it is not an inventory of all repository files.

## Reproduction and verification

See [REPRODUCIBILITY.md](REPRODUCIBILITY.md) for environment requirements, commands, expected checks and limitations. The public package permits inspection of reported data, reanalysis of the archived E1 timing reports, and inspection and attempted reruns of the included E2/E3 protocols. It does not contain every original raw-data directory, historical regression archive or upstream Git object required by all preserved scripts. A full end-to-end rerun from this public checkout has not been independently validated.

Local and CI measurements must not be pooled. Ratios of medians differ from medians of paired ratios. Bootstrap intervals are conditional descriptive estimates. Rendering microbenchmarks do not measure displayed application FPS. Structural metrics do not directly measure maintainability. Agreement of tested outputs does not prove full program equivalence. No independent external replication is claimed.

## License and citation

See [LICENSE-SCOPE.md](LICENSE-SCOPE.md) for the scope of the existing CC BY 4.0 declaration and the separate status of source code and third-party material. Public access is not a blanket software license.

Cite Vladimir A. Madin, *Structural evolution and equivalence-preserving optimization of a browser-based application* (research artifact), GitHub, https://github.com/vmadin81-ui/pacman-ijict-artifact, and the **exact commit SHA** used. Use a commit-specific URL (GitHub's tree view for that SHA), not just the mutable default branch. A repository commit identifier is not a DOI.
